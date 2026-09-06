"""
Build the resume PDF that the portfolio links to.

    python scripts/build_resume.py

Writes public/Vishal Aryav Bhandary.pdf. Layout follows the single-column
ATS-friendly format Vishal has used since 2024: centred name, a contact rule,
then bold section headings over a hairline.

Edit RESUME below and re-run. Requires: pip install fpdf2
"""
import os

from fpdf import FPDF

NAME = "VISHAL ARYAV BHANDARY"
CONTACT = ("Wadala, Mumbai  |  +91 83107 90047  |  vishalswasthi@gmail.com  |  "
           "linkedin.com/in/vishal-aryav-bhandary  |  github.com/Vishal-bhandary")

PROFILE = (
    "Project Engineer working across workflow automation, data engineering and analysis in a manufacturing "
    "environment. Background spans full-stack development, ETL pipelines and machine learning, with a record of "
    "turning business requirements into systems that cut manual effort and improve data accuracy. Equally at home "
    "writing the documentation that makes a system usable."
)

EDUCATION = [
    ("Bachelor of Engineering, Artificial Intelligence & Machine Learning",
     "Srinivas Institute of Technology, Mangalore (VTU)  |  Dec 2021 - May 2025  |  Grade: 8.33"),
    ("Pre-University, Computer Science",
     "St. Aloysius College (Autonomous), Mangalore  |  2020 - 2021  |  Percentage: 85%"),
]

EXPERIENCE = [
    ("All Time Plastics Limited - Project Engineer  |  Wadala, Mumbai  |  Feb 2026 - Present", [
        "Designed and implemented enterprise workflow systems on monday.com, improving process visibility across departments.",
        "Automated operational workflows, reducing manual effort and improving data accuracy and traceability.",
        "Built a custom IF/ELSE logic engine to express branching rules native automations could not handle.",
        "Mapped business processes into scalable digital systems and supported reporting for cross-functional teams.",
    ]),
    ("Swizosoft - Documentation & Web Systems Support (Freelance)  |  Remote  |  Jun 2025 - Jan 2026", [
        "Produced technical documentation for software products and training modules: user guides, API references, process workflows.",
        "Transformed complex product information into simple, actionable content for developers and clients.",
        "Handled web development tasks to integrate documentation across digital platforms.",
    ]),
    ("Jaidev Hydraulics - Software Design Intern  |  Mangaluru  |  Oct 2024 - Mar 2025", [
        "Built a full-stack Inventory Management System: React front end, Node.js and Express backend, Sequelize over MySQL.",
        "Implemented stock tracking, product transfers, user authentication and role-based access control.",
        "Deployed to cPanel via GitHub Actions CI/CD and FTP, covering staging and production.",
        "Added database validations, query optimisation and automated backups; coordinated features with stakeholders.",
    ]),
    ("Independent Freelance - Web Development & Support  |  2024 - Present", [
        "Delivered eight projects for private clients: web builds, ongoing development support and documentation.",
        "Handled scoping, delivery and client communication end to end.",
        "Currently building a portfolio site for a dance choreographer.",
    ]),
    ("Iris - Machine Learning Intern  |  Mangalore  |  Oct 2023 - Dec 2023", [
        "Built a deep learning model in TensorFlow and OpenCV to detect rust in industrial components.",
        "Applied CNN image classification with data augmentation and noise reduction; optimised inference.",
    ]),
]

PROJECTS = [
    ("SQL Data Warehouse", [
        "End-to-end warehouse on a layered bronze, silver and gold architecture with automated ETL between layers.",
        "Star schema and dimensional model designed for BI tools to query directly.",
    ]),
    ("E-Commerce Analytics Data Engineering Pipeline", [
        "Staging, transformation and data-quality layers in Python and SQLAlchemy over MySQL.",
        "Star-schema model feeding a Power BI reporting layer.",
    ]),
    ("RoboServe - Scheduling & Face-Aware Navigation Robot (Final Year Project, Team Lead)  |  Aug 2024 - Dec 2024", [
        "Led a 5-member team across hardware and software modules; owned planning and task breakdown.",
        "Real-time facial recognition driving automated scheduling and attendance tracking.",
    ]),
]

SKILLS = [
    ("Programming & Data", "Python (Pandas, NumPy), SQL (MySQL, PostgreSQL, T-SQL), JavaScript, TypeScript, HTML/CSS"),
    ("Frameworks", "React, Node.js, Express, Sequelize, Django, REST APIs"),
    ("Machine Learning", "TensorFlow, PyTorch, OpenCV, CNNs, Transfer Learning (VGG19), scikit-learn"),
    ("Data & Analytics", "Power BI, Excel, ETL, Star schema design, Data analysis, Reporting"),
    ("Tools & Platforms", "Git, GitHub, GitHub Actions (CI/CD), monday.com Enterprise, Notion, Jira, Trello"),
    ("Core Skills", "Process optimisation, Workflow automation, Technical documentation, Research, Stakeholder communication"),
]

CERTIFICATIONS = (
    "McKinsey.org Forward Program, McKinsey & Company (Dec 2025)  |  Negotiation Foundations, LinkedIn (2025)  |  "
    "Career Essentials in Project Management, Microsoft and LinkedIn (2025)  |  Project Management Foundations: "
    "Risk, and Managing Project Stakeholders, LinkedIn (2025)  |  Microsoft 365: Managing Projects, Collaborating, "
    "Optimizing Your Work, LinkedIn (2025)  |  Getting Started with Databricks for Data Engineering, Databricks "
    "(2025)  |  Power BI Job Simulation, PwC Switzerland via Forage (2024)  |  Celonis Foundations and Academic "
    "Process Mining Fundamentals, Celonis (2024)  |  Prompt Design in Vertex AI, Google Cloud (2024)  |  Python "
    "for Data Science, IBM (2023)  |  Python Programming, Ethnotech Academy (2023).  25 in total on LinkedIn; "
    "badges at credly.com/users/vishal-bhandary.57878218/badges"
)

AWARDS = (
    "Student Council President, led a 48-member team at Srinivas Institute of Technology  |  Chair, IEEE Student "
    "Branch  |  Public speaker and event anchor  |  1st place, Strategic IT Manager Competition (inter-college)  |  "
    "1st place, ASPIRE case-study competition  |  Delegate, Model United Nations, St Aloysius College"
)

INK = (17, 17, 17)
GREY = (90, 90, 90)
RULE = (170, 170, 170)


FONTS_DIR = os.path.join(os.environ.get("WINDIR", "C:" + os.sep + "Windows"), "Fonts")
FONT_CANDIDATES = [
    ("Calibri", "calibri.ttf", "calibrib.ttf"),
    ("Arial", "arial.ttf", "arialbd.ttf"),
]


class Resume(FPDF):
    scale = 1.0
    """Single-column resume. Uses an embedded Unicode font so bullets and
    accented characters render; falls back to core Helvetica if neither
    system font is present."""

    family = "Helvetica"

    def use_best_font(self):
        for name, regular, bold in FONT_CANDIDATES:
            regular = os.path.join(FONTS_DIR, regular)
            bold = os.path.join(FONTS_DIR, bold)
            if os.path.exists(regular) and os.path.exists(bold):
                self.add_font(name, "", regular)
                self.add_font(name, "B", bold)
                self.family = name
                return name
        return "Helvetica"

    def header(self):
        pass

    def footer(self):
        pass

    def section(self, title):
        self.ln(1.8)
        self.set_font(self.family, "B", 11.5 * self.scale)
        self.set_text_color(*INK)
        self.cell(0, 5 * self.scale, title, new_x="LMARGIN", new_y="NEXT")
        y = self.get_y() + 0.6
        self.set_draw_color(*RULE)
        self.set_line_width(0.25)
        self.line(self.l_margin, y, self.w - self.r_margin, y)
        self.ln(2.2)

    def bullets(self, items):
        self.set_font(self.family, "", 9.8 * self.scale)
        self.set_text_color(*INK)
        for it in items:
            x = self.get_x()
            self.cell(3.4, 4.1 * self.scale, "•")
            self.set_x(x + 3.4)
            self.multi_cell(self.w - self.l_margin - self.r_margin - 3.4, 4.1 * self.scale, it,
                            new_x="LMARGIN", new_y="NEXT")
        self.ln(0.6)


def build(path="public/Vishal Aryav Bhandary.pdf", scale=1.0, quiet=False):
    pdf = Resume(format="A4", unit="mm")
    pdf.scale = scale
    pdf.use_best_font()
    pdf.set_auto_page_break(auto=True, margin=10)
    pdf.set_margins(14, 11, 14)
    pdf.add_page()
    pdf.set_title("Vishal Aryav Bhandary - Resume")
    pdf.set_author("Vishal Aryav Bhandary")

    # header
    pdf.set_font(pdf.family, "B", 18 * pdf.scale)
    pdf.set_text_color(*INK)
    pdf.cell(0, 8 * pdf.scale, NAME, align="C", new_x="LMARGIN", new_y="NEXT")
    pdf.set_font(pdf.family, "", 8.6 * pdf.scale)
    pdf.set_text_color(*GREY)
    pdf.cell(0, 4.4 * pdf.scale, CONTACT, align="C", new_x="LMARGIN", new_y="NEXT")
    pdf.ln(1.2)

    pdf.section("Profile")
    pdf.set_font(pdf.family, "", 9.8 * pdf.scale)
    pdf.set_text_color(*INK)
    pdf.multi_cell(0, 4.1 * pdf.scale, PROFILE, new_x="LMARGIN", new_y="NEXT")

    pdf.section("Education")
    for degree, detail in EDUCATION:
        pdf.set_font(pdf.family, "B", 10.2 * pdf.scale)
        pdf.cell(0, 4.4 * pdf.scale, degree, new_x="LMARGIN", new_y="NEXT")
        pdf.set_font(pdf.family, "", 9.6 * pdf.scale)
        pdf.set_text_color(*GREY)
        pdf.cell(0, 4.1 * pdf.scale, "      " + detail, new_x="LMARGIN", new_y="NEXT")
        pdf.set_text_color(*INK)
        pdf.ln(1.0)

    pdf.section("Experience")
    for headline, items in EXPERIENCE:
        pdf.set_font(pdf.family, "B", 10.2 * pdf.scale)
        pdf.multi_cell(0, 4.4 * pdf.scale, headline, new_x="LMARGIN", new_y="NEXT")
        pdf.bullets(items)

    pdf.section("Projects")
    for headline, items in PROJECTS:
        pdf.set_font(pdf.family, "B", 10.2 * pdf.scale)
        pdf.multi_cell(0, 4.4 * pdf.scale, headline, new_x="LMARGIN", new_y="NEXT")
        pdf.bullets(items)

    pdf.section("Core Skills")
    for label, value in SKILLS:
        pdf.set_font(pdf.family, "B", 9.8 * pdf.scale)
        w = pdf.get_string_width(label + ": ") + 0.5
        pdf.cell(w, 4.4 * pdf.scale, label + ":")
        pdf.set_font(pdf.family, "", 9.8 * pdf.scale)
        pdf.multi_cell(pdf.w - pdf.l_margin - pdf.r_margin - w, 4.4 * pdf.scale, value,
                       new_x="LMARGIN", new_y="NEXT")

    pdf.section("Certifications")
    pdf.set_font(pdf.family, "", 9.8 * pdf.scale)
    pdf.set_text_color(*INK)
    pdf.multi_cell(0, 4.1 * pdf.scale, CERTIFICATIONS, new_x="LMARGIN", new_y="NEXT")

    pdf.section("Awards & Leadership")
    pdf.set_font(pdf.family, "", 9.8 * pdf.scale)
    pdf.set_text_color(*INK)
    pdf.multi_cell(0, 4.1 * pdf.scale, AWARDS, new_x="LMARGIN", new_y="NEXT")

    pdf.output(path)
    if not quiet:
        print(f"wrote {path}  ({pdf.page_no()} pages, scale {scale:.2f})")
    return pdf.page_no()


def build_fitted(path="public/Vishal Aryav Bhandary.pdf"):
    """Step the type down until the whole resume lands on a single page.
    A second page holding six lines looks worse than 9pt type."""
    scale = 1.0
    while scale >= 0.86:
        if build(path, scale=scale, quiet=True) == 1:
            build(path, scale=scale)
            return
        scale -= 0.02
    build(path, scale=0.86)
    print("note: still over one page at minimum scale, trim some content")


if __name__ == "__main__":
    build_fitted()
