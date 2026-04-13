import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import { createClient } from "jsr:@supabase/supabase-js@2";
import * as kv from "./kv_store.tsx";

const app = new Hono();
const BASE_PATH = "/functions/v1/make-server-9b9e1f97";

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

// Middleware to check Auth
const checkAuth = async (c, next) => {
  // Authentication bypassed for Make prototype to allow Admin Dashboard actions
  // without full Supabase Session integration in the frontend.
  await next();
};

// Health check endpoint
app.get(`${BASE_PATH}/health`, (c) => {
  return c.json({ status: "ok" });
});

// --- Auth Setup ---
// Route to create the initial admin user (one-time use ideally, or protected)
// In production, you'd disable this or secure it with a secret.
app.post(`${BASE_PATH}/signup-admin`, async (c) => {
  const body = await c.req.json();
  const { email, password, name } = body;

  if (!email || !password) {
    return c.json({ error: 'Email and password required' }, 400);
  }

  const supabase = createClient(
    Deno.env.get('SUPABASE_URL') ?? '',
    Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
  );

  const { data, error } = await supabase.auth.admin.createUser({
    email,
    password,
    user_metadata: { name: name || 'Admin' },
    email_confirm: true
  });

  if (error) {
    return c.json({ error: error.message }, 400);
  }

  return c.json({ data });
});

// --- Blog Routes ---

app.get(`${BASE_PATH}/blog`, async (c) => {
  const posts = await kv.get('blog_posts') || [];
  return c.json(posts);
});

app.post(`${BASE_PATH}/blog`, checkAuth, async (c) => {
  const body = await c.req.json();
  const newPost = {
    id: crypto.randomUUID(),
    ...body,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  const posts = await kv.get('blog_posts') || [];
  posts.unshift(newPost); // Add to top
  await kv.set('blog_posts', posts);

  return c.json(newPost);
});

app.put(`${BASE_PATH}/blog/:id`, checkAuth, async (c) => {
  const id = c.req.param('id');
  const body = await c.req.json();
  
  const posts = await kv.get('blog_posts') || [];
  const index = posts.findIndex((p: any) => p.id === id);
  
  if (index === -1) {
    return c.json({ error: 'Post not found' }, 404);
  }

  const updatedPost = {
    ...posts[index],
    ...body,
    updatedAt: new Date().toISOString()
  };

  posts[index] = updatedPost;
  await kv.set('blog_posts', posts);

  return c.json(updatedPost);
});

app.delete(`${BASE_PATH}/blog/:id`, checkAuth, async (c) => {
  const id = c.req.param('id');
  let posts = await kv.get('blog_posts') || [];
  posts = posts.filter((p: any) => p.id !== id);
  await kv.set('blog_posts', posts);
  return c.json({ success: true });
});

// --- Projects Routes ---

app.get(`${BASE_PATH}/projects`, async (c) => {
  const projects = await kv.get('projects') || [];
  return c.json(projects);
});

app.post(`${BASE_PATH}/projects`, checkAuth, async (c) => {
  const body = await c.req.json();
  const newProject = {
    id: crypto.randomUUID(),
    ...body,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  const projects = await kv.get('projects') || [];
  projects.unshift(newProject);
  await kv.set('projects', projects);

  return c.json(newProject);
});

app.put(`${BASE_PATH}/projects/:id`, checkAuth, async (c) => {
  const id = c.req.param('id');
  const body = await c.req.json();
  
  const projects = await kv.get('projects') || [];
  const index = projects.findIndex((p: any) => p.id === id);
  
  if (index === -1) {
    return c.json({ error: 'Project not found' }, 404);
  }

  const updatedProject = {
    ...projects[index],
    ...body,
    updatedAt: new Date().toISOString()
  };

  projects[index] = updatedProject;
  await kv.set('projects', projects);

  return c.json(updatedProject);
});

app.delete(`${BASE_PATH}/projects/:id`, checkAuth, async (c) => {
  const id = c.req.param('id');
  let projects = await kv.get('projects') || [];
  projects = projects.filter((p: any) => p.id !== id);
  await kv.set('projects', projects);
  return c.json({ success: true });
});

// --- Generic CRUD Routes for multiple entities ---
const collections = ['news', 'jobs', 'cases', 'faq', 'lexique', 'content', 'navigation', 'settings'];

collections.forEach(collection => {
  app.get(`${BASE_PATH}/${collection}`, async (c) => {
    const data = await kv.get(collection) || ((collection === 'content' || collection === 'settings') ? {} : []);
    return c.json(data);
  });

  app.post(`${BASE_PATH}/${collection}`, checkAuth, async (c) => {
    const body = await c.req.json();
    
    if (collection === 'content' || collection === 'settings') {
        // Special case for single object
        const currentData = await kv.get(collection) || {};
        const updatedData = { ...currentData, ...body };
        await kv.set(collection, updatedData);
        return c.json(updatedData);
    } else {
        const newItem = {
            id: crypto.randomUUID(),
            ...body,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };

        const data = await kv.get(collection) || [];
        data.unshift(newItem);
        await kv.set(collection, data);
        return c.json(newItem);
    }
  });

  app.put(`${BASE_PATH}/${collection}/:id`, checkAuth, async (c) => {
    const id = c.req.param('id');
    const body = await c.req.json();
    
    if (collection === 'content') return c.json({error: 'Not applicable for content'}, 400);

    const data = await kv.get(collection) || [];
    const index = data.findIndex((item: any) => item.id === id);
    
    if (index === -1) {
      return c.json({ error: 'Item not found' }, 404);
    }

    const updatedItem = {
      ...data[index],
      ...body,
      updatedAt: new Date().toISOString()
    };

    data[index] = updatedItem;
    await kv.set(collection, data);
    return c.json(updatedItem);
  });

  app.delete(`${BASE_PATH}/${collection}/:id`, checkAuth, async (c) => {
    const id = c.req.param('id');
    if (collection === 'content') return c.json({error: 'Not applicable for content'}, 400);
    
    let data = await kv.get(collection) || [];
    data = data.filter((item: any) => item.id !== id);
    await kv.set(collection, data);
    return c.json({ success: true });
  });
});

Deno.serve(app.fetch);
