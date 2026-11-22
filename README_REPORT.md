# RecallCode B.Tech Industrial Training Report (MiKTeX Format)

This folder contains the complete, submission-ready LaTeX training report for **RecallCode** formatted according to the **Guru Nanak Dev Engineering College (GNDEC), Ludhiana** Department of Computer Science and Engineering 4-Week Training Report Guidelines.

---

## File Location
- **LaTeX Source File:** [`RecallCode_Training_Report.tex`](./RecallCode_Training_Report.tex)

---

## Training Report Details Configured
- **Student Name:** Gurkirat Singh
- **University Roll No.:** 2434978
- **Branch Roll No.:** 2415078
- **Department:** Department of Computer Science and Engineering
- **College:** Guru Nanak Dev Engineering College, Ludhiana
- **Training Organization:** AlertEnterprise
- **Duration / Dates:** 22 June 2026 to 24 July 2026 (June–July, 2026)
- **Supervisors:** Amarjot Kaur and Navjot Singh Tung

---

## How to Compile in MiKTeX / LaTeX

### Option A: Using MiKTeX Console / TeXworks (Windows)
1. Open **TeXworks** (comes pre-installed with MiKTeX) or **TeXstudio**.
2. Open `RecallCode_Training_Report.tex`.
3. In the dropdown at the top, select **pdfLaTeX**.
4. Click the green **Play (Compile)** button.
5. Compile twice (`pdfLaTeX` $\to$ `pdfLaTeX`) so that the Table of Contents, List of Figures, and List of Tables page numbers resolve automatically.

### Option B: Using Overleaf (Online)
1. Go to [Overleaf](https://www.overleaf.com) and create a new blank project.
2. Replace `main.tex` with the contents of `RecallCode_Training_Report.tex`.
3. Click **Recompile**.

### Option C: Using Command Line (Linux / macOS / Windows Terminal)
```bash
pdflatex RecallCode_Training_Report.tex
pdflatex RecallCode_Training_Report.tex
```

---

## How to Insert Screenshots Later

The report includes custom placeholder boxes created using standard LaTeX frames so it compiles cleanly without requiring image files.

When you are ready to insert real screenshots or diagrams:
1. Save your screenshot as an image (e.g., `images/workspace.png`).
2. Replace the corresponding `\imageplaceholder{...}{...}` line with:
   ```latex
   \begin{center}
     \includegraphics[width=\linewidth]{images/workspace.png}
   \end{center}
   ```
3. Make sure to include `\usepackage{graphicx}` in the preamble if using `\includegraphics`.

---

## Report Structure Summary (Matching Guidelines & Sample)
- **Outer Cover Page:** GNDEC title page layout with degree, roll numbers, and institute details.
- **Inner Title Page:** Official report inner title page.
- **Certificate:** AlertEnterprise company training completion certificate with signature blocks.
- **Candidate's Declaration:** Official declaration with GNDEC Viva-Voce endorsement.
- **Abstract:** Comprehensive 1-page summary of RecallCode.
- **Acknowledgement:** Formal acknowledgement of GNDEC leadership, AlertEnterprise mentors, and faculty.
- **List of Figures & Tables:** Automatically generated.
- **Definitions, Acronyms and Abbreviations:** Detailed table of 20 technical terms.
- **Table of Contents:** Complete hierarchical chapter and section mapping.
- **Chapter 1: Introduction:** Organization overview, problem formulation ($R = e^{-t/S}$ and SM-2 retention), existing vs proposed systems.
- **Chapter 2: Requirement Analysis & Specification (SRS):** Feasibility, functional, performance, security, and hardware/software tables.
- **Chapter 3: System Design:** Layered modular architecture, SM-2 formulas, API contracts, DFDs, data dictionary, ER diagrams, 1NF/2NF/3NF normalization.
- **Chapter 4: Implementation, Testing & Maintenance:** Technology details, coding standards, 4-week schedule table, TC-01 to TC-09 test cases, and maintenance guidelines.
- **Chapter 5: Results & Discussions:** Module breakdowns, 9 screenshot placeholders, real API execution traces, and performance benchmarks.
- **Chapter 6: Conclusion & Future Scope:** Technical summary and future roadmap (real-time mock interviews, mobile app, offline PWA).
- **Appendix:** Appendix A (Project Files) & Appendix B (Setup and Execution commands).
- **References / Bibliography:** 12 IEEE style citations following GNDEC standards.
