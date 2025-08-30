import Sidebar from "@/components/Sidebar";
import "../../styles/main.css";


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const loggedIn = {firstName: "Morris", lastName: "Lesinko"}; // TODO: get from auth
  return (
    <main className="center-layout">
        <Sidebar users={loggedIn}/>
        {children}
    </main>
  );
}
