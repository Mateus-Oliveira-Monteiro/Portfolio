/* Gera o currículo em PDF a partir de window.CONTENT (mesmos dados do site). */
(function () {
  "use strict";

  var L = {
    en: {
      summaryT: "Summary", xpT: "Experience", intlT: "Education & international programs", projT: "Selected projects",
      commT: "Leadership, teaching & community", certT: "Certifications & courses", skillsT: "Skills", langT: "Languages",
      summary: "Full-stack developer with experience in SRE/observability for Brazil's largest banks, Angular front end for a weather-intelligence platform used by thousands of coffee growers, and full-stack + AI automation that cut 95% of the time and cost of an expense flow. Robotics coach, conference host and speaker. Awarded the ELAP scholarship (Canada, 2027) and a funded double-degree master's in Portugal (2027-2028).",
      location: "Brazil / Canada (2027)", inProgress: "in progress", file: "Mateus_Monteiro_Resume_EN.pdf",
      footer: "Always up-to-date version: portfolio website", page: "Page",
      eduNotes: ["Funded double degree: R$ 20k grant, 1 of 2 spots in my class", "ELAP scholarship (Government of Canada): the only spot among 10 institutions", "Thesis: CellScan, AI for automated cell counting in microscopy", "Final project presented: FUB - Fazendo um Bico, a gig-work marketplace in React"],
      comm: [
        "Robotics coach, Autobots (IF Sul de Minas, 2025-2026): coached 5 students for the OBR; 2nd place at Feira ET (Varginha, 2026) and state stage.",
        "Main host & organizer, X Jornada da Computação (2025): 500+ students, 8 talks, 10 workshops.",
        "Speaker, XI Jornada da Computação (Oct 2026): \"From process design to solution\", invited by my HVAR manager; ~100 viewers.",
        "Volunteer teaching: robotics (LEGO/Arduino) for ~10 local schools (10-40 students each); Google Sheets & Docs for ~20 Business Administration students; teaching assistant in Databases II, Data Structures II and Cybersecurity.",
        "2018: robotics team leader at Colégio Meta: champions of the TPR (São Paulo Robotics Tournament), OBR national stage (João Pessoa), FLL Innovative Project award."
      ]
    },
    pt: {
      summaryT: "Resumo", xpT: "Experiência", intlT: "Formação e programas internacionais", projT: "Projetos em destaque",
      commT: "Liderança, ensino e comunidade", certT: "Certificações e cursos", skillsT: "Habilidades", langT: "Idiomas",
      summary: "Desenvolvedor full-stack com experiência em SRE/observabilidade para os maiores bancos do Brasil, front-end em Angular para uma plataforma de inteligência climática usada por milhares de cafeicultores e automação full-stack com IA que reduziu em 95% o tempo e o custo de um fluxo de despesas. Treinador de robótica, apresentador de evento e palestrante. Contemplado com a bolsa ELAP (Canadá, 2027) e com dupla diplomação com mestrado subsidiado em Portugal (2027-2028).",
      location: "Brasil / Canadá (2027)", inProgress: "em andamento", file: "Mateus_Monteiro_Curriculo_PT.pdf",
      footer: "Versão sempre atualizada: site do portfólio", page: "Página",
      eduNotes: ["Dupla diplomação subsidiada: R$ 20 mil, 1 de 2 vagas da turma", "Bolsa ELAP (governo do Canadá): vaga única entre 10 instituições", "TCC: CellScan, IA para contagem automatizada de células em microscopia", "TCC apresentado: FUB - Fazendo um Bico, plataforma de bicos em React"],
      comm: [
        "Treinador de robótica, Autobots (IF Sul de Minas, 2025-2026): treinei 5 alunos para a OBR; 2º lugar na Feira ET (Varginha, 2026) e etapa estadual.",
        "Apresentador principal e organizador da X Jornada da Computação (2025): mais de 500 alunos, 8 palestras e 10 minicursos.",
        "Palestrante na XI Jornada da Computação (out 2026): \"Do desenho de processo à solução\", a convite do meu gestor na HVAR; cerca de 100 espectadores.",
        "Ensino voluntário: robótica (LEGO/Arduino) para cerca de 10 escolas da região (10 a 40 alunos cada); Google Planilhas e Docs para cerca de 20 alunos de Administração; monitor em Banco de Dados 2, Estrutura de Dados 2 e Cibersegurança.",
        "2018: líder do time de robótica do Colégio Meta: campeões do TPR (Torneio Paulista de Robótica), etapa nacional da OBR (João Pessoa), prêmio Projeto Inovador na FLL."
      ]
    }
  };

  var PROJECTS = ["CellScan", "Machado Public Library website", "Granja Paineiras · AI automation", "Congressional expense anomalies"];

  function clean(s) {
    return String(s).replace(/→/g, "->").replace(/[“”]/g, '"').replace(/[‘’]/g, "'").replace(/[✓◌▹●]/g, "").replace(/−/g, "-").replace(/×/g, "x");
  }

  window.buildCV = function (lang) {
    var C = window.CONTENT, P = C.profile, T = L[lang] || L.en;
    function t(v) { if (v == null) return ""; if (typeof v === "string" || Array.isArray(v)) return v; return v[lang] != null ? v[lang] : v.en; }
    var jsPDF = window.jspdf.jsPDF;
    var doc = new jsPDF({ unit: "pt", format: "a4" });
    var W = doc.internal.pageSize.getWidth(), H = doc.internal.pageSize.getHeight();
    var M = 42, X = M, CW = W - 2 * M, y = M;
    var ACC = [8, 120, 150], INK = [20, 24, 33], MUT = [92, 100, 117], LINE = [214, 219, 228];
    var site = P.links.site || location.origin;

    function color(c) { doc.setTextColor(c[0], c[1], c[2]); }
    function font(style, size) { doc.setFont("helvetica", style); doc.setFontSize(size); }
    function need(h) { if (y + h > H - 46) { doc.addPage(); y = M; } }
    function para(text, size, style, col, indent, lh) {
      font(style || "normal", size); color(col || INK);
      var lines = doc.splitTextToSize(clean(text), CW - (indent || 0));
      var lineH = size * (lh || 1.32);
      lines.forEach(function (ln) { need(lineH); doc.text(ln, X + (indent || 0), y + size * .8); y += lineH; });
    }
    function bullet(text, size) {
      size = size || 9.3;
      font("normal", size);
      var lines = doc.splitTextToSize(clean(text), CW - 12);
      var lh = size * 1.27;
      need(lh * Math.min(lines.length, 2));
      color(ACC); doc.text("•", X + 1, y + size * .8);
      color(INK);
      lines.forEach(function (ln) { need(lh); doc.text(ln, X + 12, y + size * .8); y += lh; });
      y += 1.5;
    }
    function section(title) {
      need(40); y += 4;
      font("bold", 10.5); color(ACC);
      doc.text(clean(title).toUpperCase(), X, y + 9, { charSpace: .6 });
      y += 14; doc.setDrawColor(LINE[0], LINE[1], LINE[2]); doc.setLineWidth(.7); doc.line(X, y, X + CW, y); y += 8;
    }
    function rowHead(left, right, sub) {
      need(34);
      font("normal", 9); var rw = right ? doc.getTextWidth(clean(right)) : 0;
      font("bold", 11); color(INK); var lw = doc.getTextWidth(clean(left));
      doc.text(clean(left), X, y + 9);
      if (right) {
        if (lw + rw + 16 > CW) { y += 13; font("normal", 9); color(MUT); doc.text(clean(right), X, y + 9); }
        else { font("normal", 9); color(MUT); doc.text(clean(right), X + CW, y + 9, { align: "right" }); }
      }
      y += 14;
      if (sub) { font("italic", 9.4); color(MUT); var sl = doc.splitTextToSize(clean(sub), CW * 0.78); sl.forEach(function (l) { doc.text(l, X, y + 8); y += 12; }); }
      y += 2;
    }

    /* header */
    font("bold", 24); color(INK); doc.text(P.name, X, y + 20); y += 30;
    font("normal", 11); color(ACC); doc.text(clean(t(P.roles).join("  |  ")), X, y + 9); y += 17;
    var age = typeof window.PORTFOLIO_AGE === "function" ? window.PORTFOLIO_AGE() : null;
    var meta = (lang === "pt" && age ? age + " anos  ·  " : "") + T.location + "  ·  " + P.email + "  ·  " + P.phone;
    font("normal", 9.2); color(MUT); doc.text(clean(meta), X, y + 8); y += 13;
    var links = [["LinkedIn", P.links.linkedin], ["GitHub", P.links.github], ["Credly", P.links.credly], ["Portfolio", site]];
    var lx = X; font("normal", 9.2);
    links.forEach(function (l, i) {
      color(ACC); doc.textWithLink(l[0], lx, y + 8, { url: l[1] });
      lx += doc.getTextWidth(l[0]);
      if (i < links.length - 1) { color(MUT); doc.text("  ·  ", lx, y + 8); lx += doc.getTextWidth("  ·  "); }
    });
    y += 14;

    section(T.summaryT);
    para(T.summary, 9.5, "normal", INK);

    section(T.xpT);
    C.experience.forEach(function (x) {
      rowHead(t(x.role) + "  —  " + x.company, t(x.period) + "  ·  " + t(x.place));
      t(x.highlights).slice(0, 3).forEach(function (h) { bullet(h); });
      font("normal", 8.6); color(MUT);
      var st = doc.splitTextToSize("Stack: " + x.stack.join(", "), CW - 12);
      st.forEach(function (l) { need(11); doc.text(l, X + 12, y + 7); y += 11; });
      y += 5;
    });

    section(T.intlT);
    C.education.forEach(function (e, i) {
      rowHead(t(e.degree), t(e.period), e.school);
      if (T.eduNotes[i]) { y -= 2; font("normal", 9); color(MUT); doc.splitTextToSize(clean(T.eduNotes[i]), CW * 0.78).forEach(function (l) { need(11.5); doc.text(l, X, y + 8); y += 11.5; }); y += 4; }
    });

    section(T.projT);
    C.projects.filter(function (p) { return PROJECTS.indexOf(typeof p.name === "string" ? p.name : p.name.en) >= 0; }).forEach(function (p) {
      need(30);
      font("bold", 10); color(INK);
      var name = clean(t(p.name)) + (p.year ? " (" + p.year + ")" : "");
      if (p.links && p.links[0]) doc.textWithLink(name, X, y + 8, { url: p.links[0].url }); else doc.text(name, X, y + 8);
      var nw = doc.getTextWidth(name);
      font("normal", 8.8); color(MUT); doc.text("  ·  " + clean(p.stack.slice(0, 5).join(", ")), X + nw, y + 8);
      y += 13;
      var sent = p.cvText ? [t(p.cvText)] : t(p.text).match(/[^.!?]+[.!?]+(\s|$)/g) || [t(p.text)];
      para(sent.slice(0, 2).join("").trim(), 9.3, "normal", INK, 0, 1.3);
      y += 4;
    });

    section(T.commT);
    T.comm.forEach(function (c) { bullet(c); });

    section(T.certT);
    C.certifications.forEach(function (c) {
      bullet(c.name + " — " + c.issuer + (c.status === "done" ? "" : " (" + T.inProgress + ")"));
    });
    bullet(C.courses.map(function (c) { return t(c.name) + " (" + c.hours + "h)"; }).join("  ·  "));

    section(T.skillsT);
    C.skills.forEach(function (s) {
      need(14);
      font("bold", 9.4); color(INK);
      var g = clean(t(s.group)) + ": ";
      doc.text(g, X, y + 8);
      var gw = doc.getTextWidth(g);
      font("normal", 9.4); color(INK);
      var ls = doc.splitTextToSize(s.items.join(", "), CW - gw);
      ls.forEach(function (l, i) { need(12.5); doc.text(clean(l), X + (i === 0 ? gw : gw), y + 8); y += 12.5; });
    });

    need(14);
    font("bold", 9.4); color(INK); var lg = T.langT + ": "; doc.text(lg, X, y + 8); var lgw = doc.getTextWidth(lg);
    font("normal", 9.4); doc.text(clean(C.languages.map(function (l) { return t(l.name) + " – " + t(l.level); }).join("  ·  ")), X + lgw, y + 8); y += 12.5;

    /* footer on every page */
    var n = doc.getNumberOfPages();
    for (var i = 1; i <= n; i++) {
      doc.setPage(i);
      font("normal", 8); color(MUT);
      doc.textWithLink(clean(T.footer + ": " + site), M, H - 26, { url: site });
      doc.text(T.page + " " + i + "/" + n, W - M, H - 26, { align: "right" });
    }

    doc.setProperties({ title: P.name + " — " + (lang === "pt" ? "Currículo" : "Résumé"), author: P.name, subject: t(P.roles).join(", "), keywords: "full-stack, angular, react, sre, devops, gcp, aws, ai" });
    if (window.__CV_RETURN__) return doc.output("datauristring");
    doc.save(T.file);
  };
})();
