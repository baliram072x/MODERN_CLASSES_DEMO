import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

Deno.serve(async (req) => {
  const supabaseAdmin = createClient(
    Deno.env.get("SUPABASE_URL")!,
    Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
  );

  const email = "admin@modernclasses.com";
  const password = "Admin@123";

  // Create user
  const { data: user, error: createError } = await supabaseAdmin.auth.admin.createUser({
    email,
    password,
    email_confirm: true,
    user_metadata: { full_name: "Super Admin" },
  });

  if (createError && !createError.message.includes("already been registered")) {
    return new Response(JSON.stringify({ error: createError.message }), { status: 400 });
  }

  const userId = user?.user?.id;
  if (!userId) {
    // User already exists, find them
    const { data: users } = await supabaseAdmin.auth.admin.listUsers();
    const existing = users?.users?.find((u) => u.email === email);
    if (!existing) {
      return new Response(JSON.stringify({ error: "Could not find or create user" }), { status: 400 });
    }

    // Assign role
    await supabaseAdmin.from("user_roles").upsert(
      { user_id: existing.id, role: "super_admin" },
      { onConflict: "user_id,role" }
    );

    return new Response(JSON.stringify({ message: "Admin already exists, role ensured", email, password }));
  }

  // Assign super_admin role
  const { error: roleError } = await supabaseAdmin.from("user_roles").insert({
    user_id: userId,
    role: "super_admin",
  });

  return new Response(
    JSON.stringify({
      message: "Admin created successfully!",
      email,
      password,
      roleError: roleError?.message || null,
    })
  );
});
