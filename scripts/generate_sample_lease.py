"""Generate the fictional lease used by the Negotiation Simulator demo."""

from pathlib import Path

from reportlab.lib import colors
from reportlab.lib.enums import TA_CENTER, TA_LEFT
from reportlab.lib.pagesizes import letter
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.units import inch
from reportlab.platypus import (
    KeepTogether,
    Paragraph,
    SimpleDocTemplate,
    Spacer,
    Table,
    TableStyle,
)


ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "output" / "pdf" / "sample-residential-lease.pdf"

NAVY = colors.HexColor("#0A1020")
INK = colors.HexColor("#172033")
MUTED = colors.HexColor("#58647A")
CYAN = colors.HexColor("#2AA79D")
PALE_CYAN = colors.HexColor("#E8F7F5")
LINE = colors.HexColor("#D7DEE9")
PAPER = colors.HexColor("#FBFCFE")


def footer(canvas, document):
    canvas.saveState()
    width, height = letter
    canvas.setFillColor(NAVY)
    canvas.rect(0, height - 0.54 * inch, width, 0.54 * inch, fill=1, stroke=0)
    canvas.setFillColor(CYAN)
    canvas.rect(0, height - 0.57 * inch, width, 0.03 * inch, fill=1, stroke=0)
    canvas.setFont("Helvetica-Bold", 8)
    canvas.setFillColor(colors.white)
    canvas.drawString(0.72 * inch, height - 0.34 * inch, "NORTHSTAR PROPERTY MANAGEMENT")
    canvas.setFont("Helvetica", 7.5)
    canvas.setFillColor(colors.HexColor("#BFC9DC"))
    canvas.drawRightString(width - 0.72 * inch, height - 0.34 * inch, "FICTIONAL DEMO DOCUMENT")

    canvas.setStrokeColor(LINE)
    canvas.line(0.72 * inch, 0.52 * inch, width - 0.72 * inch, 0.52 * inch)
    canvas.setFont("Helvetica", 7.5)
    canvas.setFillColor(MUTED)
    canvas.drawString(0.72 * inch, 0.32 * inch, "No legal force - created solely for Negotiation Simulator")
    canvas.drawRightString(width - 0.72 * inch, 0.32 * inch, f"Page {document.page}")
    canvas.restoreState()


def section(number, title, body, styles):
    return KeepTogether(
        [
            Paragraph(f"{number}. {title}", styles["section"]),
            Spacer(1, 4),
            Paragraph(body, styles["body"]),
            Spacer(1, 11),
        ]
    )


def build():
    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    document = SimpleDocTemplate(
        str(OUTPUT),
        pagesize=letter,
        rightMargin=0.72 * inch,
        leftMargin=0.72 * inch,
        topMargin=0.82 * inch,
        bottomMargin=0.72 * inch,
        title="Fictional Sample Residential Lease Agreement",
        author="Negotiation Simulator",
        subject="Fictional supporting document for a product demonstration",
    )

    base = getSampleStyleSheet()
    styles = {
        "eyebrow": ParagraphStyle(
            "Eyebrow",
            parent=base["Normal"],
            fontName="Helvetica-Bold",
            fontSize=7.5,
            leading=10,
            textColor=CYAN,
            alignment=TA_CENTER,
            spaceAfter=7,
        ),
        "title": ParagraphStyle(
            "Title",
            parent=base["Title"],
            fontName="Helvetica-Bold",
            fontSize=20,
            leading=24,
            textColor=NAVY,
            alignment=TA_CENTER,
            spaceAfter=5,
        ),
        "subtitle": ParagraphStyle(
            "Subtitle",
            parent=base["Normal"],
            fontName="Helvetica",
            fontSize=9,
            leading=13,
            textColor=MUTED,
            alignment=TA_CENTER,
            spaceAfter=14,
        ),
        "section": ParagraphStyle(
            "Section",
            parent=base["Heading2"],
            fontName="Helvetica-Bold",
            fontSize=9.3,
            leading=12,
            textColor=NAVY,
            spaceAfter=0,
        ),
        "body": ParagraphStyle(
            "Body",
            parent=base["BodyText"],
            fontName="Helvetica",
            fontSize=8.7,
            leading=13.2,
            textColor=INK,
            alignment=TA_LEFT,
        ),
        "small": ParagraphStyle(
            "Small",
            parent=base["BodyText"],
            fontName="Helvetica",
            fontSize=7.8,
            leading=11,
            textColor=MUTED,
        ),
        "callout": ParagraphStyle(
            "Callout",
            parent=base["BodyText"],
            fontName="Helvetica-Bold",
            fontSize=8.2,
            leading=12,
            textColor=NAVY,
            alignment=TA_CENTER,
        ),
    }

    story = [
        Spacer(1, 5),
        Paragraph("FICTIONAL SAMPLE - FOR PRODUCT DEMONSTRATION ONLY", styles["eyebrow"]),
        Paragraph("RESIDENTIAL LEASE AGREEMENT", styles["title"]),
        Paragraph("1180 Alder Way, Apartment 5B, Harbor City", styles["subtitle"]),
    ]

    details = [
        ["Landlord / Manager", "Northstar Property Management"],
        ["Tenant", "Jordan Lee"],
        ["Lease term", "May 1, 2025 through April 30, 2026"],
        ["Monthly rent", "$2,150 due on the first day of each month"],
        ["Security deposit", "$2,400"],
    ]
    detail_table = Table(details, colWidths=[1.55 * inch, 4.5 * inch])
    detail_table.setStyle(
        TableStyle(
            [
                ("BACKGROUND", (0, 0), (0, -1), PALE_CYAN),
                ("TEXTCOLOR", (0, 0), (0, -1), NAVY),
                ("TEXTCOLOR", (1, 0), (1, -1), INK),
                ("FONTNAME", (0, 0), (0, -1), "Helvetica-Bold"),
                ("FONTNAME", (1, 0), (1, -1), "Helvetica"),
                ("FONTSIZE", (0, 0), (-1, -1), 8.3),
                ("LEADING", (0, 0), (-1, -1), 11),
                ("GRID", (0, 0), (-1, -1), 0.55, LINE),
                ("VALIGN", (0, 0), (-1, -1), "MIDDLE"),
                ("LEFTPADDING", (0, 0), (-1, -1), 8),
                ("RIGHTPADDING", (0, 0), (-1, -1), 8),
                ("TOPPADDING", (0, 0), (-1, -1), 6),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 6),
            ]
        )
    )
    story.extend([detail_table, Spacer(1, 15)])

    story.extend(
        [
            section(
                1,
                "SECURITY DEPOSIT",
                "Tenant has paid a security deposit of <b>$2,400</b>. The deposit may be applied only to unpaid rent, damage beyond ordinary wear and tear, or cleaning needed to restore the premises to the level of reasonable cleanliness documented at move-in. The deposit is not advance rent.",
                styles,
            ),
            section(
                2,
                "MOVE-IN CONDITION AND PHOTOGRAPHS",
                "The parties acknowledge the Move-In Condition Record attached to this Agreement. Tenant may supplement that record with dated photographs delivered within seven days after move-in. Those photographs form part of the condition record and must be considered when assessing any move-out charge.",
                styles,
            ),
            section(
                3,
                "CARE AND REASONABLE CLEANLINESS",
                "Tenant will keep the premises reasonably clean and will promptly report material damage. Tenant is not responsible for ordinary fading, minor scuffs, aging paint, pre-existing conditions, or deterioration resulting from ordinary residential use. Professional cleaning is not automatically required if the premises are returned reasonably clean.",
                styles,
            ),
            section(
                4,
                "MOVE-OUT REVIEW AND DEDUCTIONS",
                "Manager will compare move-out condition with the move-in record and any timely photographs. Any proposed deduction must be itemized by category and amount. On request, Manager will provide reasonable supporting documentation, such as an invoice, receipt, estimate, photograph, or written explanation showing the basis of the charge. Charges must account for prior condition and ordinary wear and tear.",
                styles,
            ),
            section(
                5,
                "RETURN OF BALANCE",
                "Within fourteen calendar days after the later of lease termination and return of all keys, Manager will send Tenant the remaining deposit balance together with the itemized deduction statement described above. The parties may agree in writing to a different payment date while discussing a disputed charge.",
                styles,
            ),
            section(
                6,
                "GOOD-FAITH COMMUNICATION",
                "Before either party begins a formal proceeding concerning the deposit, the parties will make a reasonable effort to exchange relevant records and discuss disputed charges by email or another written channel. This clause does not state or waive any legal right or deadline that may apply outside this fictional agreement.",
                styles,
            ),
        ]
    )

    callout = Table(
        [[Paragraph("This agreement is fictional, jurisdiction-neutral, and created only for an OpenAI Build Week product demonstration. It is not a legal template and must not be used as a real lease.", styles["callout"])]],
        colWidths=[6.05 * inch],
    )
    callout.setStyle(
        TableStyle(
            [
                ("BACKGROUND", (0, 0), (-1, -1), PALE_CYAN),
                ("BOX", (0, 0), (-1, -1), 0.7, CYAN),
                ("LEFTPADDING", (0, 0), (-1, -1), 12),
                ("RIGHTPADDING", (0, 0), (-1, -1), 12),
                ("TOPPADDING", (0, 0), (-1, -1), 9),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 9),
            ]
        )
    )
    story.extend([callout, Spacer(1, 18)])

    story.extend(
        [
            Spacer(1, 8),
            Paragraph("MOVE-IN CONDITION RECORD", styles["title"]),
            Paragraph("Attachment A to the fictional Residential Lease Agreement", styles["subtitle"]),
        ]
    )
    condition_rows = [
        ["Area", "Condition noted at move-in", "Tenant photo reference"],
        ["Living room", "Two light wall scuffs near the west window; small patched nail holes.", "IMG-104, IMG-105"],
        ["Living room floor", "Long surface scratch beside the balcony door; finish worn at threshold.", "IMG-108, IMG-109"],
        ["Bedroom", "Paint slightly faded behind prior headboard; no structural damage.", "IMG-116"],
        ["Kitchen", "Clean; minor cabinet-edge wear consistent with age.", "IMG-121"],
        ["Bathroom", "Clean; small chip in vanity corner noted before occupancy.", "IMG-128"],
    ]
    condition_table = Table(condition_rows, colWidths=[1.05 * inch, 3.55 * inch, 1.45 * inch], repeatRows=1)
    condition_table.setStyle(
        TableStyle(
            [
                ("BACKGROUND", (0, 0), (-1, 0), NAVY),
                ("TEXTCOLOR", (0, 0), (-1, 0), colors.white),
                ("FONTNAME", (0, 0), (-1, 0), "Helvetica-Bold"),
                ("FONTNAME", (0, 1), (-1, -1), "Helvetica"),
                ("FONTSIZE", (0, 0), (-1, -1), 8.1),
                ("LEADING", (0, 0), (-1, -1), 11),
                ("GRID", (0, 0), (-1, -1), 0.55, LINE),
                ("VALIGN", (0, 0), (-1, -1), "TOP"),
                ("ROWBACKGROUNDS", (0, 1), (-1, -1), [PAPER, colors.white]),
                ("LEFTPADDING", (0, 0), (-1, -1), 7),
                ("RIGHTPADDING", (0, 0), (-1, -1), 7),
                ("TOPPADDING", (0, 0), (-1, -1), 7),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 7),
            ]
        )
    )
    story.extend(
        [
            condition_table,
            Spacer(1, 18),
            Paragraph(
                "Tenant states that the listed photo references were delivered to Manager by email on May 4, 2025. This record describes condition only; it does not establish any legal conclusion.",
                styles["body"],
            ),
            Spacer(1, 25),
        ]
    )

    signature_data = [
        ["TENANT", "MANAGER"],
        ["Jordan Lee", "Northstar Property Management"],
        ["Signature: /s/ Jordan Lee", "By: /s/ Morgan Ellis, Property Manager"],
        ["Date: April 28, 2025", "Date: April 28, 2025"],
    ]
    signature_table = Table(signature_data, colWidths=[3.0 * inch, 3.0 * inch])
    signature_table.setStyle(
        TableStyle(
            [
                ("TEXTCOLOR", (0, 0), (-1, 0), CYAN),
                ("FONTNAME", (0, 0), (-1, 0), "Helvetica-Bold"),
                ("FONTNAME", (0, 1), (-1, -1), "Helvetica"),
                ("FONTSIZE", (0, 0), (-1, -1), 8.3),
                ("LINEABOVE", (0, 0), (-1, 0), 0.7, LINE),
                ("TOPPADDING", (0, 0), (-1, 0), 9),
                ("TOPPADDING", (0, 1), (-1, -1), 6),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 4),
                ("VALIGN", (0, 0), (-1, -1), "TOP"),
            ]
        )
    )
    story.extend(
        [
            signature_table,
            Spacer(1, 24),
            callout,
        ]
    )

    document.build(story, onFirstPage=footer, onLaterPages=footer)
    print(OUTPUT)


if __name__ == "__main__":
    build()
