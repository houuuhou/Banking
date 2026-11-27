import SideBar from "@/components/SideBar";
import Image from "next/image";
import MobileNav from "@/components/MobileNav";
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const loggedIn = { FirstName: " HouRi", LastName: "BA" };
  return (
    <main className="flex h-screan w-full font-inter">
      <SideBar user={loggedIn} />
      <div className="flex flex-col size-full">
        <div className="root-layout">
          <Image
            alt="Horizen-logo"
            src="/icons/logo.svg"
            width={34}
            height={34}
          />
          <div>
            <MobileNav user={loggedIn} />
          </div>
        </div>
        {children}
      </div>
    </main>
  );
}
