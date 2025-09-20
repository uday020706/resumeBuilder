
import "./globals.css";
import Navbar from "./components/Navbar";

export const metadata = {
  title: "Resume Builder",
  description: "Build your professional resume online",
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className= "min-h-screen bg-gray-50"
      >
        {/* <Navbar/> */}
        <main className="max-w-6xl mx-auto p-6">
          {children}
        </main>
      </body>
    </html>
  );
}
