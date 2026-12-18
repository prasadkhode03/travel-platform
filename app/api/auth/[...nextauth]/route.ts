import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

// In a real app, you would check a database here. 
// For now, we use a mock array so you can test logging in.
const users = [
  { id: "1", name: "Test User", email: "test@example.com", password: "password123" }
];

const handler = NextAuth({
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email", placeholder: "test@example.com" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null;

        // Find user (Simulated Database)
        const user = users.find(u => u.email === credentials.email);

        if (user && user.password === credentials.password) {
          return { id: user.id, name: user.name, email: user.email };
        }
        
        return null; // Login failed
      }
    })
  ],
  pages: {
    signIn: '/login', // Redirect to our custom login page
  },
  secret: "some-super-secret-key-for-development-only", // Required for NextAuth
});

export { handler as GET, handler as POST };