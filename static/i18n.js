(function () {
  "use strict";

  var baseText = {
    "Guides": "Guides",
    "Dark mode": "Dark mode",
    "Light mode": "Light mode",
    "About": "About",
    "Privacy": "Privacy",
    "Contact": "Contact",
    "Terms": "Terms",
    "Calculate": "Calculate",
    "Reset": "Reset",
    "Add": "Add",
    "Remove": "Remove",
    "Costing results": "Costing results",
    "How it works": "How it works",
    "FAQ": "FAQ",
    "Related calculators": "Related calculators",
    "Free tools for makers": "Free tools for makers",
    "Know what your handmade products": "Know what your handmade products",
    "really cost.": "really cost.",
    "Add up materials, packaging, labour and overhead. Understand your true unit cost and choose a selling price with confidence.": "Add up materials, packaging, labour and overhead. Understand your true unit cost and choose a selling price with confidence.",
    "Free to use": "Free to use",
    "No account required": "No account required",
    "Calculations stay in your browser": "Calculations stay in your browser",
    "Start here · Featured calculator": "Start here · Featured calculator",
    "Start calculating": "Start calculating",
    "A guided breakdown from batch costs to suggested price.": "A guided breakdown from batch costs to suggested price.",
    "Find your tool": "Find your tool",
    "What are you making?": "What are you making?",
    "Jump straight to the calculator you need.": "Jump straight to the calculator you need.",
    "Open calculator": "Open calculator",
    "No calculators match that search. Try another product or": "No calculators match that search. Try another product or",
    "clear your search": "clear your search",
    "Simple, useful, transparent": "Simple, useful, transparent",
    "From materials to a price you can stand behind.": "From materials to a price you can stand behind.",
    "MakerCost helps you account for the costs that are easy to overlook, so your prices reflect the work and resources behind every product.": "MakerCost helps you account for the costs that are easy to overlook, so your prices reflect the work and resources behind every product.",
    "Enter your batch": "Enter your batch",
    "Set your quantity and production details.": "Set your quantity and production details.",
    "Add every cost": "Add every cost",
    "Include materials, packaging, labour and overhead.": "Include materials, packaging, labour and overhead.",
    "Review your price": "Review your price",
    "See your unit cost and pricing breakdown.": "See your unit cost and pricing breakdown.",
    "Everyday": "Everyday",
    "Quick math for daily life.": "Quick math for daily life.",
    "Money": "Money",
    "Interest, growth and savings.": "Interest, growth and savings.",
    "Calculators": "Calculators",
    "Handmade product costing & pricing tools.": "Handmade product costing & pricing tools.",
    "Page not found": "Page not found",
    "404 · Page not found": "404 · Page not found",
    "Looks like you've taken a wrong turn.": "Looks like you've taken a wrong turn.",
    "The page may have moved, or the link may be out of date. Let’s get you back to making with clarity.": "The page may have moved, or the link may be out of date. Let’s get you back to making with clarity.",
    "Go to homepage": "Go to homepage",
    "Browse calculators": "Browse calculators",
    "Or jump straight to a calculator": "Or jump straight to a calculator",
    "Language": "Language",
    "Percentage Calculator": "Percentage Calculator",
    "Tip Calculator": "Tip Calculator",
    "Compound Interest Calculator": "Compound Interest Calculator",
    "Candle Cost Calculator": "Candle Cost Calculator",
    "Soap Cost Calculator": "Soap Cost Calculator",
    "Jewellery Cost Calculator": "Jewellery Cost Calculator",
    "Handmade Product Cost Calculator": "Handmade Product Cost Calculator",
    "How to Calculate the Cost of Handmade Products": "How to Calculate the Cost of Handmade Products",
    "How to Calculate Material and Labor Costs": "How to Calculate Material and Labor Costs",
    "Markup vs. Profit Margin: How to Price Handmade Products": "Markup vs. Profit Margin: How to Price Handmade Products",
    "How to Price Handmade Candles, Soap, and Jewellery": "How to Price Handmade Candles, Soap, and Jewellery",
    "Components of a handmade‑product cost": "Components of a handmade‑product cost",
    "Purchase vs. consumption": "Purchase vs. consumption",
    "Supported unit categories": "Supported unit categories",
    "Definitions": "Definitions",
    "Why they differ": "Why they differ",
    "Choosing the right method": "Choosing the right method",
    "Candles": "Candles",
    "Soap": "Soap",
    "Jewellery": "Jewellery",
    "General advice": "General advice",
    "Product name": "Product name",
    "Candle type": "Candle type",
    "Soap making method": "Soap making method",
    "Jewellery type": "Jewellery type",
    "Total quantity produced": "Total quantity produced",
    "Total candles produced": "Total candles produced",
    "Total soaps produced": "Total soaps produced",
    "Batch quantity (units produced)": "Batch quantity (units produced)",
    "Defective quantity": "Defective quantity",
    "Defective candles": "Defective candles",
    "Defective soaps": "Defective soaps",
    "Defective units": "Defective units",
    "Currency (ISO code)": "Currency (ISO code)",
    "Materials": "Materials",
    "Packaging": "Packaging",
    "Labor": "Labor",
    "Overhead (flat amount)": "Overhead (flat amount)",
    "Utilities (flat amount)": "Utilities (flat amount)",
    "Miscellaneous expenses": "Miscellaneous expenses",
    "Pricing method": "Pricing method",
    "Markup percentage": "Markup percentage",
    "Target margin percentage": "Target margin percentage",
    "Manual selling price per unit": "Manual selling price per unit",
    "What do you want to know?": "What do you want to know?",
    "What is X% of Y?": "What is X% of Y?",
    "X is what percent of Y?": "X is what percent of Y?",
    "Percentage change from X to Y": "Percentage change from X to Y",
    "Bill amount": "Bill amount",
    "Tip percentage": "Tip percentage",
    "Split between": "Split between",
    "Starting amount": "Starting amount",
    "Annual interest rate": "Annual interest rate",
    "Years": "Years",
    "Compounding frequency": "Compounding frequency",
    "Yearly": "Yearly",
    "Monthly": "Monthly",
    "Daily": "Daily",
    "Container": "Container",
    "Pillar": "Pillar",
    "Votive": "Votive",
    "Wax-melt": "Wax-melt",
    "Cold Process": "Cold Process",
    "Hot Process": "Hot Process",
    "Melt & Pour": "Melt & Pour",
    "Necklace": "Necklace",
    "Bracelet": "Bracelet",
    "Earrings": "Earrings",
    "Ring": "Ring",
    "Other": "Other",
    "Material name": "Material name",
    "Purchase quantity": "Purchase quantity",
    "Purchase unit": "Purchase unit",
    "Purchase price (per purchaseQty)": "Purchase price (per purchaseQty)",
    "Consumed quantity": "Consumed quantity",
    "Consumed unit": "Consumed unit",
    "Packaging name": "Packaging name",
    "Task": "Task",
    "Hours": "Hours",
    "Hourly rate": "Hourly rate",
    "Total batch cost": "Total batch cost",
    "Sellable units": "Sellable units",
    "Cost per sellable unit": "Cost per sellable unit",
    "Selling price per unit": "Selling price per unit",
    "Total potential revenue": "Total potential revenue",
    "Total profit": "Total profit",
    "Profit per unit": "Profit per unit",
    "Profit margin": "Profit margin",
    "Materials cost": "Materials cost",
    "Packaging cost": "Packaging cost",
    "Labor cost": "Labor cost",
    "Overhead": "Overhead",
    "Utilities": "Utilities",
    "Miscellaneous": "Miscellaneous",
    "Final balance": "Final balance",
    "Total interest earned": "Total interest earned",
    "Growth multiple": "Growth multiple",
    "Tip": "Tip",
    "Total with tip": "Total with tip",
    "Formula": "Formula",
    "Result": "Result",
    "Absolute change": "Absolute change"
    ,"Material name":"Material name","Purchase quantity":"Purchase quantity","Purchase unit":"Purchase unit","Purchase price (per purchaseQty)":"Purchase price (per purchaseQty)","Consumed quantity":"Consumed quantity","Consumed unit":"Consumed unit","Packaging name":"Packaging name","Task":"Task","Hours":"Hours","Hourly rate":"Hourly rate","Name":"Name","People":"people","Container":"Container","Pillar":"Pillar","Votive":"Votive","Wax-melt":"Wax-melt","Cold Process":"Cold Process","Hot Process":"Hot Process","Melt & Pour":"Melt & Pour","Necklace":"Necklace","Bracelet":"Bracelet","Earrings":"Earrings","Ring":"Ring","Other":"Other"
  };

  function copyWith(overrides) {
    var text = {};
    Object.keys(baseText).forEach(function (key) { text[key] = key; });
    Object.keys(overrides).forEach(function (key) { text[key] = overrides[key]; });
    return { locale: "en-US", dir: "ltr", text: text, placeholders: {} };
  }

  var en = copyWith({});
  var zhCN = copyWith({
    "Guides":"指南","Dark mode":"深色模式","Light mode":"浅色模式","About":"关于","Privacy":"隐私","Contact":"联系","Terms":"条款","Calculate":"计算","Reset":"重置","Add":"添加","Remove":"移除","Costing results":"计算结果","How it works":"工作原理","FAQ":"常见问题","Related calculators":"相关计算器",
    "Free tools for makers":"创作者免费工具","Know what your handmade products":"了解您的手工产品","really cost.":"的真实成本。","Add up materials, packaging, labour and overhead. Understand your true unit cost and choose a selling price with confidence.":"汇总材料、包装、人工和间接费用。了解真实单位成本，自信选择销售价格。",
    "Free to use":"免费使用","No account required":"无需注册","Calculations stay in your browser":"计算仅在浏览器中进行","Start here · Featured calculator":"从这里开始 · 推荐计算器","Start calculating":"开始计算","A guided breakdown from batch costs to suggested price.":"从批次成本到建议售价的完整分解。",
    "Find your tool":"查找工具","What are you making?":"您在制作什么？","Jump straight to the calculator you need.":"直接打开所需计算器。","Open calculator":"打开计算器","Everyday":"日常","Quick math for daily life.":"日常生活中的快速计算。","Money":"理财","Interest, growth and savings.":"利息、增长与储蓄。","Calculators":"计算器","Handmade product costing & pricing tools.":"手工产品成本与定价工具。",
    "Percentage Calculator":"百分比计算器","Tip Calculator":"小费计算器","Compound Interest Calculator":"复利计算器","Candle Cost Calculator":"蜡烛成本计算器","Soap Cost Calculator":"肥皂成本计算器","Jewellery Cost Calculator":"珠宝成本计算器","Handmade Product Cost Calculator":"手工产品成本计算器",
    "Product name":"产品名称","Candle type":"蜡烛类型","Soap making method":"制皂方法","Jewellery type":"珠宝类型","Total quantity produced":"生产总量","Defective quantity":"不合格数量","Currency (ISO code)":"货币（ISO代码）","Materials":"材料","Packaging":"包装","Labor":"人工","Overhead":"间接费用","Utilities":"水电费","Miscellaneous":"其他费用","Pricing method":"定价方式","Markup percentage":"加价百分比","Target margin percentage":"目标利润率","Manual selling price per unit":"每件手动售价","What do you want to know?":"您想知道什么？","Bill amount":"账单金额","Tip percentage":"小费百分比","Split between":"分摊人数","Starting amount":"本金","Annual interest rate":"年利率","Years":"年数","Compounding frequency":"复利频率",
    "Total batch cost":"批次总成本","Sellable units":"可销售数量","Cost per sellable unit":"每个可销售单位成本","Selling price per unit":"每单位售价","Total potential revenue":"预计总收入","Total profit":"总利润","Profit per unit":"每单位利润","Profit margin":"利润率","Final balance":"最终余额","Total interest earned":"总利息","Growth multiple":"增长倍数","Tip":"小费","Total with tip":"含小费总额","Formula":"公式","Result":"结果","Absolute change":"绝对变化","Language":"语言"
  });
  zhCN.locale = "zh-CN";

  var zhTW = copyWith({
    "Guides":"指南","Dark mode":"深色模式","Light mode":"淺色模式","About":"關於","Privacy":"隱私","Contact":"聯絡","Terms":"條款","Calculate":"計算","Reset":"重設","Add":"新增","Remove":"移除","Costing results":"計算結果","How it works":"運作方式","FAQ":"常見問題","Related calculators":"相關計算器",
    "Free tools for makers":"創作者免費工具","Know what your handmade products":"了解您的手工產品","really cost.":"的真正成本。","Add up materials, packaging, labour and overhead. Understand your true unit cost and choose a selling price with confidence.":"加總材料、包裝、人工與間接費用。了解真正的單位成本並自信選擇售價。",
    "Free to use":"免費使用","No account required":"無需註冊","Calculations stay in your browser":"計算僅在瀏覽器中進行","Start here · Featured calculator":"從這裡開始 · 推薦計算器","Start calculating":"開始計算","A guided breakdown from batch costs to suggested price.":"從批次成本到建議售價的完整分解。",
    "Find your tool":"尋找工具","What are you making?":"您正在製作什麼？","Jump straight to the calculator you need.":"直接開啟所需的計算器。","Open calculator":"開啟計算器","Everyday":"日常","Quick math for daily life.":"日常生活中的快速計算。","Money":"理財","Interest, growth and savings.":"利息、成長與儲蓄。","Calculators":"計算器","Handmade product costing & pricing tools.":"手工產品成本與定價工具。",
    "Percentage Calculator":"百分比計算器","Tip Calculator":"小費計算器","Compound Interest Calculator":"複利計算器","Candle Cost Calculator":"蠟燭成本計算器","Soap Cost Calculator":"肥皂成本計算器","Jewellery Cost Calculator":"珠寶成本計算器","Handmade Product Cost Calculator":"手工產品成本計算器",
    "Product name":"產品名稱","Candle type":"蠟燭類型","Soap making method":"製皂方法","Jewellery type":"珠寶類型","Total quantity produced":"生產總量","Defective quantity":"不良品數量","Currency (ISO code)":"貨幣（ISO代碼）","Materials":"材料","Packaging":"包裝","Labor":"人工","Overhead":"間接費用","Utilities":"水電費","Miscellaneous":"其他費用","Pricing method":"定價方式","Markup percentage":"加價百分比","Target margin percentage":"目標利潤率","Manual selling price per unit":"每件手動售價","What do you want to know?":"您想知道什麼？","Bill amount":"帳單金額","Tip percentage":"小費百分比","Split between":"分攤人數","Starting amount":"本金","Annual interest rate":"年利率","Years":"年數","Compounding frequency":"複利頻率",
    "Total batch cost":"批次總成本","Sellable units":"可銷售數量","Cost per sellable unit":"每個可銷售單位成本","Selling price per unit":"每單位售價","Total potential revenue":"預計總收入","Total profit":"總利潤","Profit per unit":"每單位利潤","Profit margin":"利潤率","Final balance":"最終餘額","Total interest earned":"總利息","Growth multiple":"成長倍數","Tip":"小費","Total with tip":"含小費總額","Formula":"公式","Result":"結果","Absolute change":"絕對變化","Language":"語言"
  });
  zhTW.locale = "zh-TW";

  var es = copyWith({
    "Guides":"Guías","Dark mode":"Modo oscuro","Light mode":"Modo claro","About":"Acerca de","Privacy":"Privacidad","Contact":"Contacto","Terms":"Términos","Calculate":"Calcular","Reset":"Restablecer","Add":"Añadir","Remove":"Eliminar","Costing results":"Resultados","How it works":"Cómo funciona","FAQ":"Preguntas frecuentes","Related calculators":"Calculadoras relacionadas",
    "Free tools for makers":"Herramientas gratuitas para creadores","Know what your handmade products":"Descubre cuánto cuestan realmente tus productos artesanales","really cost.":"","Add up materials, packaging, labour and overhead. Understand your true unit cost and choose a selling price with confidence.":"Suma materiales, embalaje, mano de obra y gastos generales. Conoce el coste unitario real y elige un precio con confianza.",
    "Free to use":"Gratis","No account required":"Sin cuenta","Calculations stay in your browser":"Los cálculos permanecen en tu navegador","Start here · Featured calculator":"Empieza aquí · Calculadora destacada","Start calculating":"Empezar a calcular","A guided breakdown from batch costs to suggested price.":"Un desglose guiado desde los costes del lote hasta el precio recomendado.",
    "Find your tool":"Encuentra tu herramienta","What are you making?":"¿Qué estás fabricando?","Jump straight to the calculator you need.":"Ve directamente a la calculadora que necesitas.","Open calculator":"Abrir calculadora","Everyday":"Cotidiano","Quick math for daily life.":"Cálculos rápidos para la vida diaria.","Money":"Dinero","Interest, growth and savings.":"Intereses, crecimiento y ahorros.","Calculators":"Calculadoras","Handmade product costing & pricing tools.":"Herramientas de costes y precios para productos artesanales.",
    "Percentage Calculator":"Calculadora de porcentajes","Tip Calculator":"Calculadora de propinas","Compound Interest Calculator":"Calculadora de interés compuesto","Candle Cost Calculator":"Calculadora de coste de velas","Soap Cost Calculator":"Calculadora de coste de jabón","Jewellery Cost Calculator":"Calculadora de coste de joyería","Handmade Product Cost Calculator":"Calculadora de coste de productos artesanales",
    "Product name":"Nombre del producto","Candle type":"Tipo de vela","Soap making method":"Método de fabricación","Jewellery type":"Tipo de joya","Total quantity produced":"Cantidad total producida","Defective quantity":"Cantidad defectuosa","Currency (ISO code)":"Moneda (código ISO)","Materials":"Materiales","Packaging":"Embalaje","Labor":"Mano de obra","Overhead":"Gastos generales","Utilities":"Servicios públicos","Miscellaneous":"Gastos varios","Pricing method":"Método de precio","Markup percentage":"Porcentaje de margen","Target margin percentage":"Margen objetivo","Manual selling price per unit":"Precio manual por unidad","What do you want to know?":"¿Qué quieres saber?","Bill amount":"Importe de la cuenta","Tip percentage":"Porcentaje de propina","Split between":"Dividir entre","Starting amount":"Importe inicial","Annual interest rate":"Tipo de interés anual","Years":"Años","Compounding frequency":"Frecuencia de capitalización",
    "Total batch cost":"Coste total del lote","Sellable units":"Unidades vendibles","Cost per sellable unit":"Coste por unidad vendible","Selling price per unit":"Precio de venta por unidad","Total potential revenue":"Ingresos potenciales totales","Total profit":"Beneficio total","Profit per unit":"Beneficio por unidad","Profit margin":"Margen de beneficio","Final balance":"Saldo final","Total interest earned":"Intereses totales","Growth multiple":"Multiplicador de crecimiento","Tip":"Propina","Total with tip":"Total con propina","Formula":"Fórmula","Result":"Resultado","Absolute change":"Cambio absoluto","Language":"Idioma"
  });
  es.locale = "es-ES";

  var ar = copyWith({
    "Guides":"الأدلة","Dark mode":"الوضع الداكن","Light mode":"الوضع الفاتح","About":"حول","Privacy":"الخصوصية","Contact":"اتصل بنا","Terms":"الشروط","Calculate":"احسب","Reset":"إعادة تعيين","Add":"إضافة","Remove":"إزالة","Costing results":"نتائج التكلفة","How it works":"كيف يعمل","FAQ":"الأسئلة الشائعة","Related calculators":"آلات حاسبة ذات صلة",
    "Free tools for makers":"أدوات مجانية للصناع","Know what your handmade products":"اعرف التكلفة الحقيقية لمنتجاتك اليدوية","really cost.":"","Add up materials, packaging, labour and overhead. Understand your true unit cost and choose a selling price with confidence.":"اجمع تكاليف المواد والتغليف والعمالة والنفقات العامة. اعرف التكلفة الحقيقية للوحدة واختر سعر البيع بثقة.",
    "Free to use":"مجاني","No account required":"لا يلزم حساب","Calculations stay in your browser":"تبقى الحسابات في متصفحك","Start here · Featured calculator":"ابدأ هنا · الآلة المميزة","Start calculating":"ابدأ الحساب","A guided breakdown from batch costs to suggested price.":"تفصيل إرشادي من تكلفة الدفعة إلى السعر المقترح.",
    "Find your tool":"اعثر على أداتك","What are you making?":"ماذا تصنع؟","Jump straight to the calculator you need.":"انتقل مباشرة إلى الآلة التي تحتاجها.","Open calculator":"افتح الآلة الحاسبة","Everyday":"يومي","Quick math for daily life.":"حسابات سريعة للحياة اليومية.","Money":"المال","Interest, growth and savings.":"الفائدة والنمو والادخار.","Calculators":"آلات حاسبة","Handmade product costing & pricing tools.":"أدوات تكلفة وتسعير المنتجات اليدوية.",
    "Percentage Calculator":"حاسبة النسبة المئوية","Tip Calculator":"حاسبة الإكرامية","Compound Interest Calculator":"حاسبة الفائدة المركبة","Candle Cost Calculator":"حاسبة تكلفة الشموع","Soap Cost Calculator":"حاسبة تكلفة الصابون","Jewellery Cost Calculator":"حاسبة تكلفة المجوهرات","Handmade Product Cost Calculator":"حاسبة تكلفة المنتجات اليدوية",
    "Product name":"اسم المنتج","Candle type":"نوع الشمعة","Soap making method":"طريقة صنع الصابون","Jewellery type":"نوع المجوهرات","Total quantity produced":"إجمالي الكمية المنتجة","Defective quantity":"الكمية المعيبة","Currency (ISO code)":"العملة (رمز ISO)","Materials":"المواد","Packaging":"التغليف","Labor":"العمالة","Overhead":"التكاليف العامة","Utilities":"المرافق","Miscellaneous":"مصاريف متنوعة","Pricing method":"طريقة التسعير","Markup percentage":"نسبة الزيادة","Target margin percentage":"نسبة الربح المستهدفة","Manual selling price per unit":"سعر البيع اليدوي للوحدة","What do you want to know?":"ماذا تريد أن تعرف؟","Bill amount":"قيمة الفاتورة","Tip percentage":"نسبة الإكرامية","Split between":"تقسيم على","Starting amount":"المبلغ الأساسي","Annual interest rate":"معدل الفائدة السنوي","Years":"سنوات","Compounding frequency":"تكرار احتساب الفائدة",
    "Total batch cost":"إجمالي تكلفة الدفعة","Sellable units":"الوحدات القابلة للبيع","Cost per sellable unit":"التكلفة لكل وحدة قابلة للبيع","Selling price per unit":"سعر البيع للوحدة","Total potential revenue":"إجمالي الإيرادات المحتملة","Total profit":"إجمالي الربح","Profit per unit":"الربح لكل وحدة","Profit margin":"هامش الربح","Final balance":"الرصيد النهائي","Total interest earned":"إجمالي الفائدة المكتسبة","Growth multiple":"مضاعف النمو","Tip":"الإكرامية","Total with tip":"الإجمالي مع الإكرامية","Formula":"المعادلة","Result":"النتيجة","Absolute change":"التغير المطلق","Language":"اللغة"
  });
  ar.locale = "ar"; ar.dir = "rtl";

  var pt = copyWith({
    "Guides":"Guias","Dark mode":"Modo escuro","Light mode":"Modo claro","About":"Sobre","Privacy":"Privacidade","Contact":"Contato","Terms":"Termos","Calculate":"Calcular","Reset":"Redefinir","Add":"Adicionar","Remove":"Remover","Costing results":"Resultados","How it works":"Como funciona","FAQ":"Perguntas frequentes","Related calculators":"Calculadoras relacionadas",
    "Free tools for makers":"Ferramentas gratuitas para criadores","Know what your handmade products":"Descubra quanto custam seus produtos artesanais","really cost.":"","Add up materials, packaging, labour and overhead. Understand your true unit cost and choose a selling price with confidence.":"Some materiais, embalagens, mão de obra e despesas gerais. Entenda o custo unitário real e escolha um preço com confiança.",
    "Free to use":"Grátis","No account required":"Sem cadastro","Calculations stay in your browser":"Os cálculos ficam no seu navegador","Start here · Featured calculator":"Comece aqui · Calculadora em destaque","Start calculating":"Começar a calcular","A guided breakdown from batch costs to suggested price.":"Uma análise guiada do custo do lote ao preço sugerido.",
    "Find your tool":"Encontre sua ferramenta","What are you making?":"O que você está produzindo?","Jump straight to the calculator you need.":"Acesse diretamente a calculadora necessária.","Open calculator":"Abrir calculadora","Everyday":"Cotidiano","Quick math for daily life.":"Cálculos rápidos para o dia a dia.","Money":"Dinheiro","Interest, growth and savings.":"Juros, crescimento e economia.","Calculators":"Calculadoras","Handmade product costing & pricing tools.":"Ferramentas de custo e preço para produtos artesanais.",
    "Percentage Calculator":"Calculadora de porcentagem","Tip Calculator":"Calculadora de gorjeta","Compound Interest Calculator":"Calculadora de juros compostos","Candle Cost Calculator":"Calculadora de custo de velas","Soap Cost Calculator":"Calculadora de custo de sabonetes","Jewellery Cost Calculator":"Calculadora de custo de joias","Handmade Product Cost Calculator":"Calculadora de custo de produtos artesanais",
    "Product name":"Nome do produto","Candle type":"Tipo de vela","Soap making method":"Método de fabricação","Jewellery type":"Tipo de joia","Total quantity produced":"Quantidade total produzida","Defective quantity":"Quantidade defeituosa","Currency (ISO code)":"Moeda (código ISO)","Materials":"Materiais","Packaging":"Embalagem","Labor":"Mão de obra","Overhead":"Despesas gerais","Utilities":"Serviços públicos","Miscellaneous":"Despesas diversas","Pricing method":"Método de preço","Markup percentage":"Percentual de acréscimo","Target margin percentage":"Margem alvo","Manual selling price per unit":"Preço manual por unidade","What do you want to know?":"O que você quer saber?","Bill amount":"Valor da conta","Tip percentage":"Porcentagem da gorjeta","Split between":"Dividir entre","Starting amount":"Valor inicial","Annual interest rate":"Taxa anual de juros","Years":"Anos","Compounding frequency":"Frequência de capitalização",
    "Total batch cost":"Custo total do lote","Sellable units":"Unidades vendáveis","Cost per sellable unit":"Custo por unidade vendável","Selling price per unit":"Preço de venda por unidade","Total potential revenue":"Receita potencial total","Total profit":"Lucro total","Profit per unit":"Lucro por unidade","Profit margin":"Margem de lucro","Final balance":"Saldo final","Total interest earned":"Juros totais","Growth multiple":"Multiplicador de crescimento","Tip":"Gorjeta","Total with tip":"Total com gorjeta","Formula":"Fórmula","Result":"Resultado","Absolute change":"Alteração absoluta","Language":"Idioma"
  });
  pt.locale = "pt-BR";

  var fr = copyWith({
    "Guides":"Guides","Dark mode":"Mode sombre","Light mode":"Mode clair","About":"À propos","Privacy":"Confidentialité","Contact":"Contact","Terms":"Conditions","Calculate":"Calculer","Reset":"Réinitialiser","Add":"Ajouter","Remove":"Supprimer","Costing results":"Résultats","How it works":"Fonctionnement","FAQ":"FAQ","Related calculators":"Calculateurs associés",
    "Free tools for makers":"Outils gratuits pour les créateurs","Know what your handmade products":"Découvrez le vrai coût de vos produits artisanaux","really cost.":"","Add up materials, packaging, labour and overhead. Understand your true unit cost and choose a selling price with confidence.":"Additionnez les matériaux, l'emballage, la main-d'œuvre et les frais généraux. Comprenez votre coût réel par unité et fixez un prix en toute confiance.",
    "Free to use":"Gratuit","No account required":"Sans compte","Calculations stay in your browser":"Les calculs restent dans votre navigateur","Start here · Featured calculator":"Commencer ici · Calculateur proposé","Start calculating":"Commencer le calcul","A guided breakdown from batch costs to suggested price.":"Une ventilation guidée du coût du lot au prix conseillé.",
    "Find your tool":"Trouvez votre outil","What are you making?":"Que fabriquez-vous ?","Jump straight to the calculator you need.":"Accédez directement au calculateur souhaité.","Open calculator":"Ouvrir le calculateur","Everyday":"Au quotidien","Quick math for daily life.":"Des calculs rapides pour la vie quotidienne.","Money":"Argent","Interest, growth and savings.":"Intérêts, croissance et épargne.","Calculators":"Calculateurs","Handmade product costing & pricing tools.":"Outils de coût et de tarification artisanale.",
    "Percentage Calculator":"Calculateur de pourcentage","Tip Calculator":"Calculateur de pourboire","Compound Interest Calculator":"Calculateur d'intérêts composés","Candle Cost Calculator":"Calculateur de coût de bougies","Soap Cost Calculator":"Calculateur de coût de savon","Jewellery Cost Calculator":"Calculateur de coût de bijoux","Handmade Product Cost Calculator":"Calculateur de coût de produits artisanaux",
    "Product name":"Nom du produit","Candle type":"Type de bougie","Soap making method":"Méthode de fabrication","Jewellery type":"Type de bijou","Total quantity produced":"Quantité totale produite","Defective quantity":"Quantité défectueuse","Currency (ISO code)":"Devise (code ISO)","Materials":"Matériaux","Packaging":"Emballage","Labor":"Main-d'œuvre","Overhead":"Frais généraux","Utilities":"Services publics","Miscellaneous":"Dépenses diverses","Pricing method":"Méthode de tarification","Markup percentage":"Pourcentage de majoration","Target margin percentage":"Marge cible","Manual selling price per unit":"Prix de vente manuel par unité","What do you want to know?":"Que voulez-vous savoir ?","Bill amount":"Montant de l'addition","Tip percentage":"Pourcentage du pourboire","Split between":"Partager entre","Starting amount":"Montant initial","Annual interest rate":"Taux d'intérêt annuel","Years":"Années","Compounding frequency":"Fréquence de capitalisation",
    "Total batch cost":"Coût total du lot","Sellable units":"Unités vendables","Cost per sellable unit":"Coût par unité vendable","Selling price per unit":"Prix de vente par unité","Total potential revenue":"Revenu potentiel total","Total profit":"Bénéfice total","Profit per unit":"Bénéfice par unité","Profit margin":"Marge bénéficiaire","Final balance":"Solde final","Total interest earned":"Intérêts totaux","Growth multiple":"Multiplicateur de croissance","Tip":"Pourboire","Total with tip":"Total avec pourboire","Formula":"Formule","Result":"Résultat","Absolute change":"Variation absolue","Language":"Langue"
  });
  fr.locale = "fr-FR";

  var de = copyWith({
    "Guides":"Anleitungen","Dark mode":"Dunkelmodus","Light mode":"Hellmodus","About":"Über uns","Privacy":"Datenschutz","Contact":"Kontakt","Terms":"Nutzungsbedingungen","Calculate":"Berechnen","Reset":"Zurücksetzen","Add":"Hinzufügen","Remove":"Entfernen","Costing results":"Ergebnisse","How it works":"So funktioniert es","FAQ":"FAQ","Related calculators":"Ähnliche Rechner",
    "Free tools for makers":"Kostenlose Werkzeuge für Maker","Know what your handmade products":"Erfahren Sie, was Ihre handgemachten Produkte wirklich kosten","really cost.":"","Add up materials, packaging, labour and overhead. Understand your true unit cost and choose a selling price with confidence.":"Addieren Sie Material, Verpackung, Arbeit und Gemeinkosten. Ermitteln Sie den echten Stückkostenpreis und wählen Sie einen Verkaufspreis.",
    "Free to use":"Kostenlos","No account required":"Kein Konto nötig","Calculations stay in your browser":"Berechnungen bleiben in Ihrem Browser","Start here · Featured calculator":"Hier starten · Empfohlener Rechner","Start calculating":"Berechnung starten","A guided breakdown from batch costs to suggested price.":"Eine geführte Aufteilung von Chargenkosten bis zum empfohlenen Preis.",
    "Find your tool":"Werkzeug finden","What are you making?":"Was stellen Sie her?","Jump straight to the calculator you need.":"Öffnen Sie direkt den gewünschten Rechner.","Open calculator":"Rechner öffnen","Everyday":"Alltag","Quick math for daily life.":"Schnelle Berechnungen für den Alltag.","Money":"Geld","Interest, growth and savings.":"Zinsen, Wachstum und Ersparnisse.","Calculators":"Rechner","Handmade product costing & pricing tools.":"Werkzeuge zur Kalkulation und Preisgestaltung handgemachter Produkte.",
    "Percentage Calculator":"Prozentrechner","Tip Calculator":"Trinkgeldrechner","Compound Interest Calculator":"Zinseszinsrechner","Candle Cost Calculator":"Kerzenkostenrechner","Soap Cost Calculator":"Seifenkostenrechner","Jewellery Cost Calculator":"Schmuckkostenrechner","Handmade Product Cost Calculator":"Rechner für Handwerksproduktkosten",
    "Product name":"Produktname","Candle type":"Kerzentyp","Soap making method":"Seifenherstellungsverfahren","Jewellery type":"Schmucktyp","Total quantity produced":"Gesamtmenge","Defective quantity":"Fehlmenge","Currency (ISO code)":"Währung (ISO-Code)","Materials":"Materialien","Packaging":"Verpackung","Labor":"Arbeitskosten","Overhead":"Gemeinkosten","Utilities":"Nebenkosten","Miscellaneous":"Sonstige Kosten","Pricing method":"Preisberechnung","Markup percentage":"Aufschlagsprozent","Target margin percentage":"Gewinnmarge","Manual selling price per unit":"Manueller Verkaufspreis pro Einheit","What do you want to know?":"Was möchten Sie wissen?","Bill amount":"Rechnungsbetrag","Tip percentage":"Trinkgeldprozent","Split between":"Aufteilen auf","Starting amount":"Startbetrag","Annual interest rate":"Jährlicher Zinssatz","Years":"Jahre","Compounding frequency":"Zinsperiode",
    "Total batch cost":"Gesamtkosten der Charge","Sellable units":"Verkaufsfähige Einheiten","Cost per sellable unit":"Kosten pro verkaufsfähiger Einheit","Selling price per unit":"Verkaufspreis pro Einheit","Total potential revenue":"Potenzieller Gesamtumsatz","Total profit":"Gesamtgewinn","Profit per unit":"Gewinn pro Einheit","Profit margin":"Gewinnmarge","Final balance":"Endbetrag","Total interest earned":"Erhaltene Gesamtzinsen","Growth multiple":"Wachstumsfaktor","Tip":"Trinkgeld","Total with tip":"Gesamt mit Trinkgeld","Formula":"Formel","Result":"Ergebnis","Absolute change":"Absolute Änderung","Language":"Sprache"
  });
  de.locale = "de-DE";

  var ja = copyWith({
    "Guides":"ガイド","Dark mode":"ダークモード","Light mode":"ライトモード","About":"概要","Privacy":"プライバシー","Contact":"お問い合わせ","Terms":"利用規約","Calculate":"計算","Reset":"リセット","Add":"追加","Remove":"削除","Costing results":"計算結果","How it works":"仕組み","FAQ":"よくある質問","Related calculators":"関連する計算ツール",
    "Free tools for makers":"クリエイター向け無料ツール","Know what your handmade products":"ハンドメイド製品の本当のコストを把握","really cost.":"","Add up materials, packaging, labour and overhead. Understand your true unit cost and choose a selling price with confidence.":"材料、パッケージ、人件費、間接費を合計します。実際の単位コストを把握して、販売価格を自信を持って決めましょう。",
    "Free to use":"無料","No account required":"アカウント不要","Calculations stay in your browser":"計算はブラウザ内で実行","Start here · Featured calculator":"まずはこちら · 注目の計算ツール","Start calculating":"計算を開始","A guided breakdown from batch costs to suggested price.":"バッチ原価から推奨販売価格までを分解します。",
    "Find your tool":"ツールを探す","What are you making?":"何を作っていますか？","Jump straight to the calculator you need.":"必要な計算ツールへ直接移動します。","Open calculator":"計算ツールを開く","Everyday":"日常","Quick math for daily life.":"日常生活のための簡単な計算。","Money":"お金","Interest, growth and savings.":"利息、成長、貯蓄。","Calculators":"計算ツール","Handmade product costing & pricing tools.":"ハンドメイド商品の原価計算と価格設定ツール。",
    "Percentage Calculator":"パーセント計算機","Tip Calculator":"チップ計算機","Compound Interest Calculator":"複利計算機","Candle Cost Calculator":"キャンドル原価計算機","Soap Cost Calculator":"石鹸原価計算機","Jewellery Cost Calculator":"ジュエリー原価計算機","Handmade Product Cost Calculator":"ハンドメイド製品原価計算機",
    "Product name":"製品名","Candle type":"キャンドルの種類","Soap making method":"製造方法","Jewellery type":"ジュエリーの種類","Total quantity produced":"生産数量合計","Defective quantity":"不良品数","Currency (ISO code)":"通貨（ISOコード）","Materials":"材料","Packaging":"パッケージ","Labor":"人件費","Overhead":"間接費","Utilities":"光熱費","Miscellaneous":"その他の費用","Pricing method":"価格設定方法","Markup percentage":"マークアップ率","Target margin percentage":"目標利益率","Manual selling price per unit":"手動販売価格（単位）","What do you want to know?":"何を知りたいですか？","Bill amount":"請求額","Tip percentage":"チップ率","Split between":"分割人数","Starting amount":"元本","Annual interest rate":"年利","Years":"年数","Compounding frequency":"複利の頻度",
    "Total batch cost":"バッチ原価合計","Sellable units":"販売可能数量","Cost per sellable unit":"販売可能単位あたり原価","Selling price per unit":"単位あたり販売価格","Total potential revenue":"潜在収益合計","Total profit":"利益合計","Profit per unit":"単位あたり利益","Profit margin":"利益率","Final balance":"最終残高","Total interest earned":"受取利息合計","Growth multiple":"成長倍率","Tip":"チップ","Total with tip":"チップ込み合計","Formula":"式","Result":"結果","Absolute change":"絶対変化","Language":"言語"
  });
  ja.locale = "ja-JP";

  var ru = copyWith({
    "Guides":"Руководства","Dark mode":"Тёмная тема","Light mode":"Светлая тема","About":"О сайте","Privacy":"Конфиденциальность","Contact":"Контакты","Terms":"Условия","Calculate":"Рассчитать","Reset":"Сбросить","Add":"Добавить","Remove":"Удалить","Costing results":"Результаты расчёта","How it works":"Как это работает","FAQ":"Частые вопросы","Related calculators":"Связанные калькуляторы",
    "Free tools for makers":"Бесплатные инструменты для мастеров","Know what your handmade products":"Узнайте реальную себестоимость изделий","really cost.":"","Add up materials, packaging, labour and overhead. Understand your true unit cost and choose a selling price with confidence.":"Сложите материалы, упаковку, труд и накладные расходы. Узнайте реальную себестоимость единицы и уверенно выберите цену.",
    "Free to use":"Бесплатно","No account required":"Без регистрации","Calculations stay in your browser":"Расчёты остаются в браузере","Start here · Featured calculator":"Начните здесь · Рекомендуемый калькулятор","Start calculating":"Начать расчёт","A guided breakdown from batch costs to suggested price.":"Пошаговый расчёт от стоимости партии до рекомендуемой цены.",
    "Find your tool":"Найдите инструмент","What are you making?":"Что вы создаёте?","Jump straight to the calculator you need.":"Перейдите сразу к нужному калькулятору.","Open calculator":"Открыть калькулятор","Everyday":"Повседневные","Quick math for daily life.":"Быстрые расчёты для повседневной жизни.","Money":"Финансы","Interest, growth and savings.":"Проценты, рост и сбережения.","Calculators":"Калькуляторы","Handmade product costing & pricing tools.":"Инструменты расчёта себестоимости и цен handmade-продукции.",
    "Percentage Calculator":"Калькулятор процентов","Tip Calculator":"Калькулятор чаевых","Compound Interest Calculator":"Калькулятор сложных процентов","Candle Cost Calculator":"Калькулятор стоимости свечей","Soap Cost Calculator":"Калькулятор стоимости мыла","Jewellery Cost Calculator":"Калькулятор стоимости украшений","Handmade Product Cost Calculator":"Калькулятор себестоимости изделий",
    "Product name":"Название продукта","Candle type":"Тип свечи","Soap making method":"Способ изготовления","Jewellery type":"Тип украшения","Total quantity produced":"Общее количество","Defective quantity":"Количество брака","Currency (ISO code)":"Валюта (код ISO)","Materials":"Материалы","Packaging":"Упаковка","Labor":"Труд","Overhead":"Накладные расходы","Utilities":"Коммунальные расходы","Miscellaneous":"Прочие расходы","Pricing method":"Метод ценообразования","Markup percentage":"Процент наценки","Target margin percentage":"Целевая маржа","Manual selling price per unit":"Ручная цена за единицу","What do you want to know?":"Что вы хотите узнать?","Bill amount":"Сумма счёта","Tip percentage":"Процент чаевых","Split between":"Разделить на","Starting amount":"Начальная сумма","Annual interest rate":"Годовая процентная ставка","Years":"Годы","Compounding frequency":"Частота начисления",
    "Total batch cost":"Общая стоимость партии","Sellable units":"Товарные единицы","Cost per sellable unit":"Себестоимость единицы","Selling price per unit":"Цена продажи за единицу","Total potential revenue":"Потенциальная выручка","Total profit":"Общая прибыль","Profit per unit":"Прибыль на единицу","Profit margin":"Маржа прибыли","Final balance":"Итоговый баланс","Total interest earned":"Всего начисленных процентов","Growth multiple":"Кратность роста","Tip":"Чаевые","Total with tip":"Итого с чаевыми","Formula":"Формула","Result":"Результат","Absolute change":"Абсолютное изменение","Language":"Язык"
  });
  ru.locale = "ru-RU";

  var hi = copyWith({
    "Guides":"गाइड","Dark mode":"डार्क मोड","Light mode":"लाइट मोड","About":"हमारे बारे में","Privacy":"गोपनीयता","Contact":"संपर्क","Terms":"शर्तें","Calculate":"गणना करें","Reset":"रीसेट","Add":"जोड़ें","Remove":"हटाएँ","Costing results":"गणना परिणाम","How it works":"यह कैसे काम करता है","FAQ":"अक्सर पूछे जाने वाले प्रश्न","Related calculators":"संबंधित कैलकुलेटर",
    "Free tools for makers":"निर्माताओं के लिए मुफ्त उपकरण","Know what your handmade products":"अपने हस्तनिर्मित उत्पादों की वास्तविक लागत जानें","really cost.":"","Add up materials, packaging, labour and overhead. Understand your true unit cost and choose a selling price with confidence.":"सामग्री, पैकेजिंग, श्रम और ओवरहेड जोड़ें। वास्तविक प्रति इकाई लागत समझें और आत्मविश्वास से बिक्री मूल्य चुनें।",
    "Free to use":"मुफ्त","No account required":"खाता आवश्यक नहीं","Calculations stay in your browser":"गणना आपके ब्राउज़र में रहती है","Start here · Featured calculator":"यहाँ शुरू करें · प्रमुख कैलकुलेटर","Start calculating":"गणना शुरू करें","A guided breakdown from batch costs to suggested price.":"बैच लागत से सुझाए गए मूल्य तक मार्गदर्शित विवरण।",
    "Find your tool":"अपना उपकरण खोजें","What are you making?":"आप क्या बना रहे हैं?","Jump straight to the calculator you need.":"सीधे आवश्यक कैलकुलेटर पर जाएँ।","Open calculator":"कैलकुलेटर खोलें","Everyday":"दैनिक","Quick math for daily life.":"दैनिक जीवन के लिए त्वरित गणना।","Money":"धन","Interest, growth and savings.":"ब्याज, वृद्धि और बचत।","Calculators":"कैलकुलेटर","Handmade product costing & pricing tools.":"हस्तनिर्मित उत्पाद लागत और मूल्य निर्धारण उपकरण。",
    "Percentage Calculator":"प्रतिशत कैलकुलेटर","Tip Calculator":"टिप कैलकुलेटर","Compound Interest Calculator":"चक्रवृद्धि ब्याज कैलकुलेटर","Candle Cost Calculator":"मोमबत्ती लागत कैलकुलेटर","Soap Cost Calculator":"साबुन लागत कैलकुलेटर","Jewellery Cost Calculator":"आभूषण लागत कैलकुलेटर","Handmade Product Cost Calculator":"हस्तनिर्मित उत्पाद लागत कैलकुलेटर",
    "Product name":"उत्पाद नाम","Candle type":"मोमबत्ती प्रकार","Soap making method":"साबुन बनाने की विधि","Jewellery type":"आभूषण प्रकार","Total quantity produced":"कुल उत्पादन मात्रा","Defective quantity":"दोषपूर्ण मात्रा","Currency (ISO code)":"मुद्रा (ISO कोड)","Materials":"सामग्री","Packaging":"पैकेजिंग","Labor":"श्रम","Overhead":"ओवरहेड","Utilities":"उपयोगिताएँ","Miscellaneous":"अन्य खर्च","Pricing method":"मूल्य निर्धारण विधि","Markup percentage":"मार्कअप प्रतिशत","Target margin percentage":"लक्ष्य लाभ मार्जिन","Manual selling price per unit":"प्रति इकाई मैन्युअल बिक्री मूल्य","What do you want to know?":"आप क्या जानना चाहते हैं?","Bill amount":"बिल राशि","Tip percentage":"टिप प्रतिशत","Split between":"इनके बीच बाँटें","Starting amount":"आरंभिक राशि","Annual interest rate":"वार्षिक ब्याज दर","Years":"वर्ष","Compounding frequency":"चक्रवृद्धि आवृत्ति",
    "Total batch cost":"कुल बैच लागत","Sellable units":"बिक्री योग्य इकाइयाँ","Cost per sellable unit":"प्रति बिक्री योग्य इकाई लागत","Selling price per unit":"प्रति इकाई बिक्री मूल्य","Total potential revenue":"कुल संभावित आय","Total profit":"कुल लाभ","Profit per unit":"प्रति इकाई लाभ","Profit margin":"लाभ मार्जिन","Final balance":"अंतिम शेष","Total interest earned":"कुल अर्जित ब्याज","Growth multiple":"वृद्धि गुणक","Tip":"टिप","Total with tip":"टिप सहित कुल","Formula":"सूत्र","Result":"परिणाम","Absolute change":"Absolute change","Language":"भाषा"
  });
  hi.locale = "hi-IN";

  var languages = { en: en, "zh-CN": zhCN, "zh-TW": zhTW, es: es, ar: ar, pt: pt, fr: fr, de: de, ja: ja, ru: ru, hi: hi };

  var remainingTranslations = {
    "✓ Free to use": ["✓ Free to use", "✓ 免费使用", "✓ 免費使用", "✓ Gratis", "✓ مجاني", "✓ Grátis", "✓ Gratuit", "✓ Kostenlos", "✓ 無料", "✓ Бесплатно", "✓ मुफ्त"],
    "✓ No account required": ["✓ No account required", "✓ 无需注册", "✓ 無需註冊", "✓ Sin cuenta", "✓ لا يلزم حساب", "✓ Sem cadastro", "✓ Sans compte", "✓ Kein Konto nötig", "✓ アカウント不要", "✓ Без регистрации", "✓ खाता आवश्यक नहीं"],
    "✓ Calculations stay in your browser": ["✓ Calculations stay in your browser", "✓ 计算仅在浏览器中进行", "✓ 計算僅在瀏覽器中進行", "✓ Los cálculos permanecen en tu navegador", "✓ تبقى الحسابات في متصفحك", "✓ Os cálculos ficam no seu navegador", "✓ Les calculs restent dans votre navigateur", "✓ Berechnungen bleiben in Ihrem Browser", "✓ 計算はブラウザ内で実行", "✓ Расчёты остаются в браузере", "✓ गणना आपके ब्राउज़र में रहती है"],
    "Enter candle batch details, list materials, packaging, labor, and choose a pricing method to see costs and suggested selling price.": ["Enter candle batch details, list materials, packaging, labor, and choose a pricing method to see costs and suggested selling price.", "输入蜡烛批次信息，列出材料、包装和人工，并选择定价方式，查看成本和建议售价。", "輸入蠟燭批次資料，列出材料、包裝和人工，並選擇定價方式以查看成本和建議售價。", "Introduce los datos del lote de velas, añade materiales, embalaje y mano de obra, y elige un método de precio para ver los costes y el precio de venta sugerido.", "أدخل تفاصيل دفعة الشموع والمواد والتغليف والعمالة، واختر طريقة التسعير لعرض التكاليف وسعر البيع المقترح.", "Informe os dados do lote de velas, liste materiais, embalagens e mão de obra e escolha um método de preço para ver os custos e o preço de venda sugerido.", "Saisissez les détails du lot de bougies, indiquez les matériaux, l'emballage et la main-d'œuvre, puis choisissez une méthode de tarification pour afficher les coûts et le prix de vente conseillé.", "Geben Sie die Chargendetails der Kerzen ein, listen Sie Materialien, Verpackung und Arbeitskosten auf und wählen Sie eine Preisberechnung, um Kosten und empfohlenen Verkaufspreis anzuzeigen.", "キャンドルのバッチ情報を入力し、材料、パッケージ、人件費を記入して価格設定方法を選ぶと、原価と推奨販売価格が表示されます。", "Введите данные партии свечей, укажите материалы, упаковку и трудозатраты, выберите метод ценообразования, чтобы увидеть затраты и рекомендуемую цену.", "मोमबत्ती बैच का विवरण दें, सामग्री, पैकेजिंग और श्रम सूचीबद्ध करें, फिर लागत और सुझाया गया बिक्री मूल्य देखने के लिए मूल्य निर्धारण विधि चुनें।"],
    "Enter product batch details, list materials, packaging, labor, and choose a pricing method to see costs and suggested selling price.": ["Enter product batch details, list materials, packaging, labor, and choose a pricing method to see costs and suggested selling price.", "输入产品批次信息，列出材料、包装和人工，并选择定价方式，查看成本和建议售价。", "輸入產品批次資料，列出材料、包裝和人工，並選擇定價方式以查看成本和建議售價。", "Introduce los datos del lote, añade materiales, embalaje y mano de obra, y elige un método de precio para ver los costes y el precio de venta sugerido.", "أدخل تفاصيل دفعة المنتج والمواد والتغليف والعمالة، واختر طريقة التسعير لعرض التكاليف وسعر البيع المقترح.", "Informe os dados do lote, liste materiais, embalagens e mão de obra e escolha um método de preço para ver os custos e o preço de venda sugerido.", "Saisissez les détails du lot, indiquez les matériaux, l'emballage et la main-d'œuvre, puis choisissez une méthode de tarification pour afficher les coûts et le prix de vente conseillé.", "Geben Sie die Chargendetails ein, listen Sie Materialien, Verpackung und Arbeitskosten auf und wählen Sie eine Preisberechnung, um Kosten und empfohlenen Verkaufspreis anzuzeigen.", "製品のバッチ情報を入力し、材料、パッケージ、人件費を記入して価格設定方法を選ぶと、原価と推奨販売価格が表示されます。", "Введите данные партии изделия, укажите материалы, упаковку и трудозатраты, выберите метод ценообразования, чтобы увидеть затраты и рекомендуемую цену.", "उत्पाद बैच का विवरण दें, सामग्री, पैकेजिंग और श्रम सूचीबद्ध करें, फिर लागत और सुझाया गया बिक्री मूल्य देखने के लिए मूल्य निर्धारण विधि चुनें।"],
    "Enter jewellery batch details, list materials, packaging, labor, and choose a pricing method to see costs and suggested selling price.": ["Enter jewellery batch details, list materials, packaging, labor, and choose a pricing method to see costs and suggested selling price.", "输入珠宝批次信息，列出材料、包装和人工，并选择定价方式，查看成本和建议售价。", "輸入珠寶批次資料，列出材料、包裝和人工，並選擇定價方式以查看成本和建議售價。", "Introduce los datos del lote de joyería, añade materiales, embalaje y mano de obra, y elige un método de precio para ver los costes y el precio sugerido.", "أدخل تفاصيل دفعة المجوهرات والمواد والتغليف والعمالة، واختر طريقة التسعير لعرض التكاليف وسعر البيع المقترح.", "Informe os dados do lote de joias, liste materiais, embalagens e mão de obra e escolha um método de preço para ver os custos e o preço sugerido.", "Saisissez les détails du lot de bijoux, indiquez les matériaux, l'emballage et la main-d'œuvre, puis choisissez une méthode de tarification pour afficher les coûts et le prix conseillé.", "Geben Sie die Chargendetails des Schmucks ein, listen Sie Materialien, Verpackung und Arbeitskosten auf und wählen Sie eine Preisberechnung, um Kosten und empfohlenen Verkaufspreis anzuzeigen.", "ジュエリーのバッチ情報を入力し、材料、パッケージ、人件費を記入して価格設定方法を選ぶと、原価と推奨販売価格が表示されます。", "Введите данные партии украшений, укажите материалы, упаковку и трудозатраты, выберите метод ценообразования, чтобы увидеть затраты и рекомендуемую цену.", "आभूषण बैच का विवरण दें, सामग्री, पैकेजिंग और श्रम सूचीबद्ध करें, फिर लागत और सुझाया गया बिक्री मूल्य देखने के लिए मूल्य निर्धारण विधि चुनें।"],
    "Enter soap batch details, list materials, packaging, labor, and choose a pricing method to see costs and suggested selling price.": ["Enter soap batch details, list materials, packaging, labor, and choose a pricing method to see costs and suggested selling price.", "输入肥皂批次信息，列出材料、包装和人工，并选择定价方式，查看成本和建议售价。", "輸入肥皂批次資料，列出材料、包裝和人工，並選擇定價方式以查看成本和建議售價。", "Introduce los datos del lote de jabón, añade materiales, embalaje y mano de obra, y elige un método de precio para ver los costes y el precio sugerido.", "أدخل تفاصيل دفعة الصابون والمواد والتغليف والعمالة، واختر طريقة التسعير لعرض التكاليف وسعر البيع المقترح.", "Informe os dados do lote de sabonetes, liste materiais, embalagens e mão de obra e escolha um método de preço para ver os custos e o preço sugerido.", "Saisissez les détails du lot de savons, indiquez les matériaux, l'emballage et la main-d'œuvre, puis choisissez une méthode de tarification pour afficher les coûts et le prix conseillé.", "Geben Sie die Chargendetails der Seife ein, listen Sie Materialien, Verpackung und Arbeitskosten auf und wählen Sie eine Preisberechnung, um Kosten und empfohlenen Verkaufspreis anzuzeigen.", "石鹸のバッチ情報を入力し、材料、パッケージ、人件費を記入して価格設定方法を選ぶと、原価と推奨販売価格が表示されます。", "Введите данные партии мыла, укажите материалы, упаковку и трудозатраты, выберите метод ценообразования, чтобы увидеть затраты и рекомендуемую цену.", "साबुन बैच का विवरण दें, सामग्री, पैकेजिंग और श्रम सूचीबद्ध करें, फिर लागत और सुझाया गया बिक्री मूल्य देखने के लिए मूल्य निर्धारण विधि चुनें।"],
    "To find X% of a number, divide X by 100 and multiply by the number. For example, 25% of 200 is 25 ÷ 100 × 200 = 50.": ["To find X% of a number, divide X by 100 and multiply by the number. For example, 25% of 200 is 25 ÷ 100 × 200 = 50.", "求一个数的 X%，将 X 除以 100，再乘以该数。例如，200 的 25% 等于 25 ÷ 100 × 200 = 50。", "求一個數的 X%，將 X 除以 100，再乘以該數。例如，200 的 25% 等於 25 ÷ 100 × 200 = 50。", "Para calcular el X % de un número, divide X entre 100 y multiplícalo por el número. Por ejemplo, el 25 % de 200 es 25 ÷ 100 × 200 = 50.", "لإيجاد X٪ من عدد، اقسم X على 100 ثم اضرب الناتج في العدد. مثلاً، 25٪ من 200 تساوي 25 ÷ 100 × 200 = 50.", "Para calcular X% de um número, divida X por 100 e multiplique pelo número. Por exemplo, 25% de 200 é 25 ÷ 100 × 200 = 50.", "Pour calculer X % d'un nombre, divisez X par 100 puis multipliez par ce nombre. Par exemple, 25 % de 200 = 25 ÷ 100 × 200 = 50.", "Um X % einer Zahl zu berechnen, teilen Sie X durch 100 und multiplizieren das Ergebnis mit der Zahl. Beispiel: 25 % von 200 = 25 ÷ 100 × 200 = 50.", "数の X% を求めるには、X を 100 で割り、その数を掛けます。たとえば、200 の 25% は 25 ÷ 100 × 200 = 50 です。", "किसी संख्या का X% निकालने के लिए X को 100 से भाग दें और संख्या से गुणा करें। उदाहरण: 200 का 25% = 25 ÷ 100 × 200 = 50।", "Para encontrar X% de um número, divida X por 100 e multiplique pelo número. Por exemplo, 25% de 200 é 25 ÷ 100 × 200 = 50."],
    "To find what percent X is of Y, divide X by Y and multiply by 100. Percentage change compares an old and a new value: (new − old) ÷ |old| × 100.": ["To find what percent X is of Y, divide X by Y and multiply by 100. Percentage change compares an old and a new value: (new − old) ÷ |old| × 100.", "要计算 X 占 Y 的百分比，将 X 除以 Y，再乘以 100。百分比变化用于比较新旧数值：(新值 − 旧值) ÷ |旧值| × 100。", "要計算 X 佔 Y 的百分比，將 X 除以 Y，再乘以 100。百分比變化用於比較新舊數值：(新值 − 舊值) ÷ |舊值| × 100。", "Para saber qué porcentaje representa X de Y, divide X entre Y y multiplica por 100. El cambio porcentual compara un valor antiguo y uno nuevo: (nuevo − antiguo) ÷ |antiguo| × 100.", "لمعرفة النسبة التي يمثلها X من Y، اقسم X على Y واضرب في 100. يقارن التغير المئوي بين القيمة القديمة والجديدة: (الجديدة − القديمة) ÷ |القديمة| × 100.", "Para descobrir que porcentagem X representa de Y, divida X por Y e multiplique por 100. A variação percentual compara um valor antigo e um novo: (novo − antigo) ÷ |antigo| × 100.", "Pour déterminer quel pourcentage X représente de Y, divisez X par Y et multipliez par 100. La variation en pourcentage compare une ancienne et une nouvelle valeur : (nouvelle − ancienne) ÷ |ancienne| × 100.", "Um zu berechnen, wie viel Prozent X von Y ist, teilen Sie X durch Y und multiplizieren mit 100. Die prozentuale Änderung vergleicht einen alten und einen neuen Wert: (neu − alt) ÷ |alt| × 100.", "X が Y の何パーセントかを求めるには、X を Y で割って 100 を掛けます。変化率は旧値と新値を比較します：(新値 − 旧値) ÷ |旧値| × 100。", "X, Y का कितना प्रतिशत है यह जानने के लिए X को Y से भाग देकर 100 से गुणा करें। प्रतिशत परिवर्तन पुराने और नए मान की तुलना करता है: (नया − पुराना) ÷ |पुराना| × 100।", "Para saber qual porcentagem X representa de Y, divida X por Y e multiplique por 100. A variação percentual compara um valor antigo e um novo: (novo − antigo) ÷ |antigo| × 100."],
    "How do I calculate a percentage without a calculator?": ["How do I calculate a percentage without a calculator?", "不用计算器怎么计算百分比？", "不用計算器怎麼計算百分比？", "¿Cómo calculo un porcentaje sin calculadora?", "كيف أحسب النسبة المئوية دون آلة حاسبة؟", "Como calcular uma porcentagem sem calculadora?", "Comment calculer un pourcentage sans calculatrice ?", "Wie berechne ich einen Prozentsatz ohne Taschenrechner?", "電卓を使わずにパーセンテージを計算するには？", "कैलकुलेटर के बिना प्रतिशत की गणना कैसे करें?", "Como calcular uma porcentagem sem calculadora?"],
    "Divide the percentage by 100 and multiply. A shortcut: 10% is the number with the decimal point moved one place left; 5% is half of that; 1% is two places left.": ["Divide the percentage by 100 and multiply. A shortcut: 10% is the number with the decimal point moved one place left; 5% is half of that; 1% is two places left.", "将百分比除以 100 后相乘。快捷方法：10% 是小数点左移一位；5% 是它的一半；1% 则将小数点左移两位。", "將百分比除以 100 後相乘。快速方法：10% 是小數點左移一位；5% 是它的一半；1% 則將小數點左移兩位。", "Divide el porcentaje entre 100 y multiplica. Atajo: el 10 % se obtiene moviendo la coma un lugar a la izquierda; el 5 % es la mitad; el 1 % mueve la coma dos lugares.", "اقسم النسبة المئوية على 100 ثم اضرب. طريقة سريعة: 10٪ بتحريك الفاصلة منزلة واحدة إلى اليسار؛ و5٪ نصف ذلك؛ و1٪ بتحريكها منزلتين.", "Divida a porcentagem por 100 e multiplique. Atalho: 10% é o número com a vírgula uma casa à esquerda; 5% é a metade; 1% desloca duas casas.", "Divisez le pourcentage par 100 puis multipliez. Astuce : 10 % s'obtient en déplaçant la virgule d'un rang vers la gauche ; 5 % en prenant la moitié ; 1 % en la déplaçant de deux rangs.", "Teilen Sie den Prozentsatz durch 100 und multiplizieren Sie. Abkürzung: Für 10 % verschieben Sie das Komma eine Stelle nach links; 5 % ist die Hälfte davon; für 1 % zwei Stellen.", "パーセントを 100 で割って掛けます。簡単な方法：10% は小数点を左に 1 桁移動、5% はその半分、1% は左に 2 桁移動します。", "प्रतिशत को 100 से भाग देकर गुणा करें। आसान तरीका: 10% के लिए दशमलव एक स्थान बाएँ करें; 5% उसका आधा है; 1% के लिए दो स्थान बाएँ करें।", "Divida a porcentagem por 100 e multiplique. Atalho: 10% é o número com a vírgula uma casa à esquerda; 5% é a metade; 1% desloca duas casas."],
    "Can percentage change be more than 100%?": ["Can percentage change be more than 100%?", "百分比变化可以超过 100% 吗？", "百分比變化可以超過 100% 嗎？", "¿El cambio porcentual puede superar el 100 %?", "هل يمكن أن يتجاوز التغير المئوي 100٪؟", "A variação percentual pode ser maior que 100%?", "La variation en pourcentage peut-elle dépasser 100 % ?", "Kann die prozentuale Änderung mehr als 100 % betragen?", "変化率が 100% を超えることはありますか？", "क्या प्रतिशत परिवर्तन 100% से अधिक हो सकता है?", "A variação percentual pode ser maior que 100%?"],
    "Yes. Going from 50 to 150 is a 200% increase. Anything more than doubling is an increase above 100%.": ["Yes. Going from 50 to 150 is a 200% increase. Anything more than doubling is an increase above 100%.", "可以。从 50 增加到 150 是增长 200%。增加超过一倍就意味着增长超过 100%。", "可以。從 50 增加到 150 是成長 200%。增加超過一倍就代表成長超過 100%。", "Sí. Pasar de 50 a 150 supone un aumento del 200 %. Cualquier valor que supere el doble representa un aumento superior al 100 %.", "نعم. الانتقال من 50 إلى 150 يمثل زيادة قدرها 200٪. وأي زيادة تتجاوز الضعف تكون أكبر من 100٪.", "Sim. Passar de 50 para 150 representa um aumento de 200%. Qualquer aumento acima do dobro é superior a 100%.", "Oui. Passer de 50 à 150 représente une hausse de 200 %. Toute hausse supérieure au double dépasse 100 %.", "Ja. Ein Anstieg von 50 auf 150 entspricht einer Zunahme von 200 %. Jede mehr als Verdopplung liegt über 100 %.", "はい。50 から 150 への増加は 200% です。2 倍を超える増加は 100% を超えます。", "हाँ। 50 से 150 तक जाना 200% की वृद्धि है। दोगुने से अधिक वृद्धि 100% से ऊपर होती है।", "Sim. Passar de 50 para 150 representa um aumento de 200%. Qualquer aumento acima do dobro é superior a 100%."],
    "Search candles, soap, jewellery...": ["Search candles, soap, jewellery...", "搜索蜡烛、肥皂、珠宝……", "搜尋蠟燭、肥皂、珠寶……", "Buscar velas, jabón, joyería...", "ابحث عن الشموع والصابون والمجوهرات...", "Buscar velas, sabonetes, joias...", "Rechercher bougies, savons, bijoux...", "Kerzen, Seife, Schmuck suchen...", "キャンドル、石鹸、ジュエリーを検索…", "Поиск свечей, мыла, украшений...", "मोमबत्ती, साबुन, आभूषण खोजें..."]
  };

  Object.keys(remainingTranslations).forEach(function (source) {
    remainingTranslations[source].forEach(function (translation, index) {
      var code = ["en", "zh-CN", "zh-TW", "es", "ar", "pt", "fr", "de", "ja", "ru", "hi"][index];
      languages[code].text[source] = translation;
    });
  });

  function resolveCode(code) {
    if (languages[code]) return code;
    var lower = String(code || "").toLowerCase();
    if (lower.indexOf("zh-tw") === 0 || lower.indexOf("zh-hk") === 0) return "zh-TW";
    if (lower.indexOf("zh") === 0) return "zh-CN";
    var short = lower.split("-")[0];
    return languages[short] ? short : "en";
  }

  function translate(text) {
    var code = resolveCode(document.documentElement.lang);
    var language = languages[code];
    var value = String(text == null ? "" : text).trim();
    return language.text[value] || value;
  }

  function apply(code) {
    var resolved = resolveCode(code);
    var language = languages[resolved];
    document.documentElement.lang = resolved;
    document.documentElement.dir = language.dir;

    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    var nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(function (node) {
      var value = node.nodeValue;
      var trimmed = value.trim();
      if (!trimmed) return;
      if (!node.__calcsmithOriginalText) node.__calcsmithOriginalText = trimmed;
      var translated = language.text[node.__calcsmithOriginalText];
      if (translated !== undefined) node.nodeValue = value.replace(trimmed, translated);
    });

    document.querySelectorAll("input[placeholder]").forEach(function (input) {
      var placeholder = input.getAttribute("placeholder");
      if (!input.__calcsmithOriginalPlaceholder) input.__calcsmithOriginalPlaceholder = placeholder;
      var translated = language.text[input.__calcsmithOriginalPlaceholder];
      if (translated !== undefined) input.setAttribute("placeholder", translated);
    });

    var cfgLocale = document.querySelector(".calc-form");
    if (cfgLocale) {
      try {
        var cfg = JSON.parse(cfgLocale.getAttribute("data-config"));
        cfg.locale = language.locale;
        cfgLocale.setAttribute("data-config", JSON.stringify(cfg));
      } catch (_) {}
    }
  }

  window.CalcSmithI18n = {
    languages: languages,
    resolveCode: resolveCode,
    translate: translate,
    apply: apply
  };
})();
