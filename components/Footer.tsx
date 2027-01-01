import EducationLinks from "@/components/EducationLinks";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <h2 className="footer-heading">Keep learning with Access Granted</h2>
        <EducationLinks compact />
        <div className="footer-bottom">
          &copy; {new Date().getFullYear()} <strong>Access Granted Academy</strong> — built by Aaron Frazier.
        </div>
      </div>
    </footer>
  );
}
