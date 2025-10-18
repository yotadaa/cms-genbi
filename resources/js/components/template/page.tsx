import FooterSection from "../footer/footer";
import SiteHeader from "../header/header";


export default function TemplatePage({ children }: { children: React.ReactNode }) {
    return (
        <div className="min-h-screen flex flex-col">
            <SiteHeader />
            <main>
                {children}
            </main>
            <FooterSection />
        </div>
    );
}