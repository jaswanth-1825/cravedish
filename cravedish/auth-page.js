
document.addEventListener("DOMContentLoaded", () => {
 const msg=document.getElementById("authMessage");
 const show=(text)=>{msg.textContent=text;msg.classList.add("show")};
 const url=window.CRAVEDISH_SUPABASE_URL, key=window.CRAVEDISH_SUPABASE_ANON_KEY;
 if(!url || !key || key.includes("PASTE_YOUR")) {
   show("Supabase is not connected yet. Add your Supabase publishable/anon key in supabase-config.js, then reload this page.");
   document.querySelectorAll(".auth-submit").forEach(b=>b.disabled=true); return;
 }
 const client=window.supabase.createClient(url,key);
 const nextParam=new URLSearchParams(location.search).get("next");
 const safeNext=["index.html","restaurants.html","restaurant.html","profile.html"].includes(nextParam)?nextParam:"index.html";
 const signIn=document.getElementById("signInForm");
 if(signIn) signIn.addEventListener("submit",async e=>{
   e.preventDefault(); const button=signIn.querySelector("button");button.disabled=true;button.textContent="Signing in…";msg.classList.remove("show");
   const email=signIn.email.value.trim(), password=signIn.password.value;
   const {data,error}=await client.auth.signInWithPassword({email,password});
   if(error){show(error.message);button.disabled=false;button.textContent="Sign In";return}
   location.href=safeNext;
 });
 const signUp=document.getElementById("signUpForm");
 if(signUp) signUp.addEventListener("submit",async e=>{
   e.preventDefault(); const button=signUp.querySelector("button");button.disabled=true;button.textContent="Creating account…";msg.classList.remove("show");
   const fullName=signUp.fullName.value.trim(), email=signUp.email.value.trim(), password=signUp.password.value, confirm=signUp.confirmPassword.value;
   if(password!==confirm){show("Passwords do not match.");button.disabled=false;button.textContent="Create Account";return}
   const {data,error}=await client.auth.signUp({email,password,options:{data:{full_name:fullName},emailRedirectTo:location.origin+"/sign-in.html"}});
   if(error){show(error.message);button.disabled=false;button.textContent="Create Account";return}
   if(data.session) location.href="index.html";
   else {show("Account created. Check your email for the confirmation link, then sign in.");button.disabled=false;button.textContent="Create Account";}
 });
});
