export interface TopicContent {
  title: string;
  intro: string;
  sections: ContentSection[];
}

export interface ContentSection {
  heading: string;
  body: string;
  code?: string;
  language?: string;
  note?: string;
  tip?: string;
  warning?: string;
  table?: { headers: string[]; rows: string[][] };
  list?: string[];
}

// ─── HTML CONTENT ─────────────────────────────────────────────────────────────

export const htmlContent: Record<string, TopicContent> = {
  "html/home": {
    title: "HTML Tutorial",
    intro: "HTML is the standard markup language for Web pages. With HTML you can create your own Website.",
    sections: [
      { heading: "What is HTML?", body: "HTML stands for HyperText Markup Language. It is the standard markup language for creating Web pages. HTML describes the structure of a Web page. HTML consists of a series of elements. HTML elements tell the browser how to display the content. HTML elements label pieces of content such as 'this is a heading', 'this is a paragraph', 'this is a link', etc." },
      { heading: "A Simple HTML Document", body: "Below is a simple HTML document that demonstrates the basic structure:", code: `<!DOCTYPE html>\n<html>\n<head>\n  <title>Page Title</title>\n</head>\n<body>\n\n  <h1>My First Heading</h1>\n  <p>My first paragraph.</p>\n\n</body>\n</html>`, language: "html" },
      { heading: "Example Explained", body: "", list: ["The <!DOCTYPE html> declaration defines that this document is an HTML5 document", "The <html> element is the root element of an HTML page", "The <head> element contains meta information about the HTML page", "The <title> element specifies a title for the HTML page", "The <body> element defines the document's body, and is a container for all the visible contents", "The <h1> element defines a large heading", "The <p> element defines a paragraph"] },
    ],
  },

  "html/introduction": {
    title: "HTML Introduction",
    intro: "HTML is the standard markup language for creating Web pages.",
    sections: [
      { heading: "What is an HTML Element?", body: "An HTML element is defined by a start tag, some content, and an end tag:\n\n<tagname> Content goes here... </tagname>\n\nThe HTML element is everything from the start tag to the end tag.", code: `<h1>My First Heading</h1>\n<p>My first paragraph.</p>`, language: "html" },
      { heading: "Web Browsers", body: "The purpose of a web browser (Chrome, Edge, Firefox, Safari) is to read HTML documents and display them correctly. A browser does not display the HTML tags, but uses them to determine how to display the document.", note: "Note: HTML is not case sensitive. <P> means the same as <p>. However, lowercase is recommended." },
      { heading: "HTML History", body: "Since the early days of the World Wide Web, many versions of HTML have been used:", table: { headers: ["Year", "Version"], rows: [["1989", "Tim Berners-Lee invented the www"], ["1991", "Tim Berners-Lee invented HTML"], ["1993", "Dave Raggett drafted HTML+"], ["1995", "HTML Working Group defined HTML 2.0"], ["1997", "Web standards recommendation: HTML 3.2"], ["1999", "Web standards recommendation: HTML 4.01"], ["2000", "Web standards recommendation: XHTML 1.0"], ["2008", "HTML5 public draft"], ["2012", "HTML living standard"], ["2014", "HTML5 standard"], ["2016", "HTML 5.1 candidate standard"], ["2017", "HTML5.1 second edition"], ["2017", "HTML5.2 standard"]] } },
    ],
  },

  "html/editors": {
    title: "HTML Editors",
    intro: "A simple text editor is all you need to learn HTML. Learn HTML using Notepad or TextEdit.",
    sections: [
      { heading: "HTML Editors", body: "Web pages can be created and modified by using professional HTML editors. However, for learning HTML we recommend a simple text editor like Notepad (PC) or TextEdit (Mac). Using a simple text editor is a good way to learn HTML. In this tutorial, we use Notepad for PC, and TextEdit for Mac." },
      { heading: "Step 1: Open Notepad (PC)", body: "Windows 8 or later: Open the Start Screen (the window symbol at the bottom left on your screen). Type Notepad.\n\nWindows 7 or earlier: Open Start > Programs > Accessories > Notepad" },
      { heading: "Step 2: Write Some HTML", body: "Write or copy the following HTML code into Notepad:", code: `<!DOCTYPE html>\n<html>\n<body>\n\n<h1>My First Heading</h1>\n\n<p>My first paragraph.</p>\n\n</body>\n</html>`, language: "html" },
      { heading: "Step 3: Save the HTML Page", body: "Save the file on your computer. Select File > Save as in the Notepad menu. Name the file 'index.htm' and set the encoding to UTF-8 (which is the preferred encoding for HTML files). Then click Save.", tip: "Tip: You can use either .htm or .html as file extension. There is no difference; it is entirely up to you." },
      { heading: "Step 4: View the HTML Page in Your Browser", body: "Open the saved HTML file in your favorite browser (double click on the file, or right-click - and choose 'Open with'). The result will look much like this:", note: "Popular HTML editors include VS Code, Sublime Text, Atom, and WebStorm." },
    ],
  },

  "html/basic": {
    title: "HTML Basic Examples",
    intro: "In this chapter we will show some basic HTML examples. Don't worry if we use tags you have not learned about yet.",
    sections: [
      { heading: "HTML Documents", body: "All HTML documents must start with a document type declaration: <!DOCTYPE html>. The HTML document itself begins with <html> and ends with </html>. The visible part of the HTML document is between <body> and </body>.", code: `<!DOCTYPE html>\n<html>\n<body>\n\n<h1>My First Heading</h1>\n<p>My first paragraph.</p>\n\n</body>\n</html>`, language: "html" },
      { heading: "The <!DOCTYPE> Declaration", body: "The <!DOCTYPE> declaration represents the document type, and helps browsers to display web pages correctly. It must only appear once, at the top of the page (before any HTML tags). The <!DOCTYPE> declaration is not case sensitive.", code: `<!DOCTYPE html>`, language: "html" },
      { heading: "HTML Headings", body: "HTML headings are defined with the <h1> to <h6> tags. <h1> defines the most important heading. <h6> defines the least important heading:", code: `<h1>This is heading 1</h1>\n<h2>This is heading 2</h2>\n<h3>This is heading 3</h3>`, language: "html" },
      { heading: "HTML Paragraphs", body: "HTML paragraphs are defined with the <p> tag:", code: `<p>This is a paragraph.</p>\n<p>This is another paragraph.</p>`, language: "html" },
      { heading: "HTML Links", body: "HTML links are defined with the <a> tag:", code: `<a href="https://www.example.com">This is a link</a>`, language: "html", note: "The link's destination is specified in the href attribute." },
      { heading: "HTML Images", body: "HTML images are defined with the <img> tag. The source file (src), alternative text (alt), width, and height are provided as attributes:", code: `<img src="image.jpg" alt="A descriptive text" width="104" height="142">`, language: "html" },
    ],
  },

  "html/elements": {
    title: "HTML Elements",
    intro: "An HTML element is defined by a start tag, some content, and an end tag.",
    sections: [
      { heading: "HTML Elements", body: "The HTML element is everything from the start tag to the end tag:", code: `<tagname>Content goes here...</tagname>`, language: "html" },
      { heading: "Examples of HTML elements", body: "", code: `<h1>My First Heading</h1>\n<p>My first paragraph.</p>`, language: "html", table: { headers: ["Start tag", "Element content", "End tag"], rows: [["<h1>", "My First Heading", "</h1>"], ["<p>", "My first paragraph.", "</p>"], ["<br>", "none", "none"]] } },
      { heading: "Nested HTML Elements", body: "HTML elements can be nested (this means that elements can contain other elements). All HTML documents consist of nested HTML elements.", code: `<!DOCTYPE html>\n<html>\n<body>\n\n<h1>My First Heading</h1>\n<p>My first paragraph.</p>\n\n</body>\n</html>`, language: "html" },
      { heading: "Empty HTML Elements", body: "HTML elements with no content are called empty elements. The <br> tag defines a line break, and is an empty element without a closing tag.", code: `<p>This is a <br> paragraph with a line break.</p>`, language: "html" },
      { heading: "HTML is Not Case Sensitive", body: "HTML tags are not case sensitive: <P> means the same as <p>. The HTML standard does not require lowercase tags, but modern authoring guidance recommends lowercase in HTML and requires it for stricter document types like XHTML.", tip: "Always use lowercase HTML tags." },
    ],
  },

  "html/attributes": {
    title: "HTML Attributes",
    intro: "HTML attributes provide additional information about HTML elements.",
    sections: [
      { heading: "HTML Attributes", body: "All HTML elements can have attributes. Attributes provide additional information about elements. Attributes are always specified in the start tag. Attributes usually come in name/value pairs like: name='value'." },
      { heading: "The href Attribute", body: "The <a> tag defines a hyperlink. The href attribute specifies the URL of the page the link goes to:", code: `<a href="https://www.example.com">Visit Example</a>`, language: "html" },
      { heading: "The src Attribute", body: "The <img> tag is used to embed an image in an HTML page. The src attribute specifies the path to the image to be displayed:", code: `<img src="img_girl.jpg">`, language: "html" },
      { heading: "The width and height Attributes", body: "The <img> tag should also contain the width and height attributes, which specify the width and height of the image (in pixels):", code: `<img src="img_girl.jpg" width="500" height="600">`, language: "html" },
      { heading: "The alt Attribute", body: "The required alt attribute for the <img> tag specifies an alternate text for an image, if the image for some reason cannot be displayed. This can be due to a slow connection, or an error in the src attribute, or if the user uses a screen reader.", code: `<img src="img_girl.jpg" alt="Girl with a jacket">`, language: "html" },
      { heading: "The style Attribute", body: "The style attribute is used to add styles to an element, such as color, font, size, and more.", code: `<p style="color:red;">This is a red paragraph.</p>`, language: "html" },
      { heading: "The lang Attribute", body: "You should always include the lang attribute inside the <html> tag, to declare the language of the Web page. This is meant to assist search engines and browsers.", code: `<!DOCTYPE html>\n<html lang="en">\n<body>\n...\n</body>\n</html>`, language: "html" },
      { heading: "The title Attribute", body: "The title attribute defines some extra information about an element. The value of the title attribute will be displayed as a tooltip when you mouse over the element:", code: `<p title="I'm a tooltip">This is a paragraph.</p>`, language: "html" },
    ],
  },

  "html/headings": {
    title: "HTML Headings",
    intro: "HTML headings are titles or subtitles that you want to display on a webpage.",
    sections: [
      { heading: "HTML Headings", body: "HTML headings are defined with the <h1> to <h6> tags. <h1> defines the most important heading. <h6> defines the least important heading.", code: `<h1>Heading 1</h1>\n<h2>Heading 2</h2>\n<h3>Heading 3</h3>\n<h4>Heading 4</h4>\n<h5>Heading 5</h5>\n<h6>Heading 6</h6>`, language: "html" },
      { heading: "Headings Are Important", body: "Search engines use the headings to index the structure and content of your web pages. Users often skim a page by its headings. It is important to use headings to show the document structure. <h1> headings should be used for main headings, followed by <h2> headings, then the less important <h3>, and so on.", note: "Use HTML headings for headings only. Don't use headings to make text BIG or bold." },
      { heading: "Bigger Headings", body: "Each HTML heading has a default size. However, you can specify the size for any heading with the style attribute, using the CSS font-size property:", code: `<h1 style="font-size:60px;">Heading 1</h1>`, language: "html" },
      { heading: "HTML Horizontal Rules", body: "The <hr> tag defines a thematic break in an HTML page, and is most often displayed as a horizontal rule. The <hr> element is used to separate content (or define a change) in an HTML page:", code: `<h1>This is heading 1</h1>\n<p>This is some text.</p>\n<hr>\n<h2>This is heading 2</h2>\n<p>This is some other text.</p>`, language: "html" },
      { heading: "The HTML <head> Element", body: "The HTML <head> element is a container for the following elements: <title>, <style>, <meta>, <link>, <script>, and <base>. The <head> element is placed between the <html> tag and the <body> tag.", code: `<!DOCTYPE html>\n<html>\n<head>\n  <title>My Page Title</title>\n</head>\n<body>\n  <h1>My heading</h1>\n</body>\n</html>`, language: "html" },
    ],
  },

  "html/paragraphs": {
    title: "HTML Paragraphs",
    intro: "A paragraph always starts on a new line, and is usually a block of text.",
    sections: [
      { heading: "HTML Paragraphs", body: "The HTML <p> element defines a paragraph. A paragraph always starts on a new line, and browsers automatically add some white space (a margin) before and after a paragraph.", code: `<p>This is a paragraph.</p>\n<p>This is another paragraph.</p>`, language: "html" },
      { heading: "HTML Display", body: "You cannot be sure how HTML will be displayed. Large or small screens, and resized windows will create different results. With HTML, you cannot change the display by adding extra spaces or extra lines in your HTML code. The browser will automatically remove any extra spaces and lines when the page is displayed.", code: `<p>\nThis paragraph\ncontains a lot of lines\nin the source code,\nbut the browser\nignores it.\n</p>`, language: "html" },
      { heading: "HTML Horizontal Rules", body: "The <hr> tag defines a thematic break in an HTML page, and is most often displayed as a horizontal rule:", code: `<p>Paragraph 1</p>\n<hr>\n<p>Paragraph 2</p>`, language: "html" },
      { heading: "HTML Line Breaks", body: "The HTML <br> element defines a line break. Use <br> if you want a line break (a new line) without starting a new paragraph:", code: `<p>This is<br>a paragraph<br>with line breaks.</p>`, language: "html" },
      { heading: "The HTML <pre> Element", body: "The HTML <pre> element defines preformatted text. The text inside a <pre> element is displayed in a fixed-width font (usually Courier), and it preserves both spaces and line breaks:", code: `<pre>\n  My Bonnie lies over the ocean.\n\n  My Bonnie lies over the sea.\n\n  My Bonnie lies over the ocean.\n\n  Oh, bring back my Bonnie to me.\n</pre>`, language: "html" },
    ],
  },

  "html/styles": {
    title: "HTML Styles",
    intro: "The HTML style attribute is used to add styles to an element, such as color, font, size, and more.",
    sections: [
      { heading: "The HTML Style Attribute", body: "Setting the style of an HTML element, can be done with the style attribute. The HTML style attribute has the following syntax:", code: `<tagname style="property:value;">`, language: "html" },
      { heading: "Background Color", body: "The CSS background-color property defines the background color for an HTML element.", code: `<body style="background-color:powderblue;">\n\n<h1>This is a heading</h1>\n<p>This is a paragraph.</p>\n\n</body>`, language: "html" },
      { heading: "Text Color", body: "The CSS color property defines the text color for an HTML element:", code: `<h1 style="color:blue;">This is a heading</h1>\n<p style="color:red;">This is a paragraph.</p>`, language: "html" },
      { heading: "Fonts", body: "The CSS font-family property defines the font to be used for an HTML element:", code: `<h1 style="font-family:verdana;">This is a heading</h1>\n<p style="font-family:courier;">This is a paragraph.</p>`, language: "html" },
      { heading: "Text Size", body: "The CSS font-size property defines the text size for an HTML element:", code: `<h1 style="font-size:300%;">This is a heading</h1>\n<p style="font-size:160%;">This is a paragraph.</p>`, language: "html" },
      { heading: "Text Alignment", body: "The CSS text-align property defines the horizontal text alignment for an HTML element:", code: `<h1 style="text-align:center;">Centered Heading</h1>\n<p style="text-align:center;">Centered paragraph.</p>`, language: "html" },
    ],
  },

  "html/formatting": {
    title: "HTML Text Formatting",
    intro: "HTML contains several elements for defining text with a special meaning.",
    sections: [
      { heading: "HTML Formatting Elements", body: "Formatting elements were designed to display special types of text:", list: ["<b> - Bold text", "<strong> - Important text", "<i> - Italic text", "<em> - Emphasized text", "<mark> - Marked text", "<small> - Smaller text", "<del> - Deleted text", "<ins> - Inserted text", "<sub> - Subscript text", "<sup> - Superscript text"] },
      { heading: "HTML <b> and <strong> Elements", body: "The HTML <b> element defines bold text, without any extra importance. The HTML <strong> element defines text with strong importance. The content inside is typically displayed in bold.", code: `<b>This text is bold</b>\n<strong>This text is important!</strong>`, language: "html" },
      { heading: "HTML <i> and <em> Elements", body: "The HTML <i> element defines a part of text in an alternate voice or mood. The HTML <em> element defines emphasized text. The content inside is typically displayed in italic. Tip: The <i> tag is often used to indicate a technical term, a phrase from another language, a thought, a ship name, etc.", code: `<i>This text is italic</i>\n<em>This text is emphasized</em>`, language: "html" },
      { heading: "HTML <small> Element", body: "The HTML <small> element defines smaller text:", code: `<small>This is some smaller text.</small>`, language: "html" },
      { heading: "HTML <mark> Element", body: "The HTML <mark> element defines text that should be marked or highlighted:", code: `<p>Do not forget to buy <mark>milk</mark> today.</p>`, language: "html" },
      { heading: "HTML <del> Element", body: "The HTML <del> element defines text that has been deleted from a document. Browsers will usually strike a line through deleted text:", code: `<p>My favorite color is <del>blue</del> red.</p>`, language: "html" },
      { heading: "HTML <ins> Element", body: "The HTML <ins> element defines a text that has been inserted into a document. Browsers will usually underline inserted text:", code: `<p>My favorite color is <del>blue</del> <ins>red</ins>.</p>`, language: "html" },
      { heading: "HTML <sub> and <sup> Elements", body: "The HTML <sub> element defines subscript text. Subscript text appears half a character below the normal line. The HTML <sup> element defines superscript text. Superscript text appears half a character above the normal line.", code: `<p>This is <sub>subscripted</sub> text.</p>\n<p>This is <sup>superscripted</sup> text.</p>`, language: "html" },
    ],
  },

  "html/links": {
    title: "HTML Links",
    intro: "Links are found in nearly all web pages. Links allow users to click their way from page to page.",
    sections: [
      { heading: "HTML Links - Hyperlinks", body: "HTML links are hyperlinks. You can click on a link and jump to another document. When you move the mouse over a link, the mouse arrow will turn into a little hand.", code: `<a href="url">link text</a>`, language: "html" },
      { heading: "HTML Links - The target Attribute", body: "By default, the linked page will be displayed in the current browser window. To change this, you must specify another target for the link. The target attribute specifies where to open the linked document.", table: { headers: ["Value", "Description"], rows: [["_self", "Default. Opens the document in the same window/tab as it was clicked"], ["_blank", "Opens the document in a new window or tab"], ["_parent", "Opens the document in the parent frame"], ["_top", "Opens the document in the full body of the window"]] }, code: `<a href="https://www.example.com/" target="_blank">Visit Example!</a>`, language: "html" },
      { heading: "Absolute URLs vs. Relative URLs", body: "Both examples above are using an absolute URL (a full web address) in the href attribute. A local link (a link to a page within the same website) is specified with a relative URL (without the 'https://www' part):", code: `<h2>Absolute URLs</h2>\n<p><a href="https://www.example.com/">Example</a></p>\n\n<h2>Relative URLs</h2>\n<p><a href="html_images.asp">HTML Images</a></p>`, language: "html" },
      { heading: "HTML Link Colors", body: "By default, a link will appear like this (in all browsers): An unvisited link is underlined and blue. A visited link is underlined and purple. An active link is underlined and red. You can change the link state colors, by using CSS:", code: `<style>\na:link { color: green; }\na:visited { color: pink; }\na:hover { color: hotpink; }\na:active { color: blue; }\n</style>`, language: "html" },
      { heading: "HTML Links - Create Bookmarks", body: "HTML links can be used to create bookmarks, so that readers can jump to specific parts of a web page. To create a bookmark - first create the bookmark, then add a link to it.", code: `<h2 id="C4">Chapter 4</h2>\n\n<!-- Then, add a link to the bookmark ("Jump to Chapter 4") -->\n<a href="#C4">Jump to Chapter 4</a>`, language: "html" },
    ],
  },

  "html/tables": {
    title: "HTML Tables",
    intro: "HTML tables allow web developers to arrange data into rows and columns.",
    sections: [
      { heading: "Define an HTML Table", body: "A table in HTML consists of table cells inside rows and columns.", code: `<table>\n  <tr>\n    <th>Company</th>\n    <th>Contact</th>\n    <th>Country</th>\n  </tr>\n  <tr>\n    <td>Alfreds Futterkiste</td>\n    <td>Maria Anders</td>\n    <td>Germany</td>\n  </tr>\n  <tr>\n    <td>Centro comercial</td>\n    <td>Francisco Chang</td>\n    <td>Mexico</td>\n  </tr>\n</table>`, language: "html" },
      { heading: "HTML Table Tags", body: "", table: { headers: ["Tag", "Description"], rows: [["<table>", "Defines a table"], ["<th>", "Defines a header cell in a table"], ["<tr>", "Defines a row in a table"], ["<td>", "Defines a cell in a table"], ["<caption>", "Defines a table caption"], ["<colgroup>", "Specifies a group of one or more columns in a table for formatting"], ["<col>", "Specifies column properties for each column within a <colgroup> element"], ["<thead>", "Groups the header content in a table"], ["<tbody>", "Groups the body content in a table"], ["<tfoot>", "Groups the footer content in a table"]] } },
      { heading: "HTML Table Borders", body: "HTML tables can have borders of different styles and shapes. To add a border, use the CSS border property on table, th, and td elements:", code: `table, th, td {\n  border: 1px solid black;\n}`, language: "css" },
      { heading: "HTML Table Sizes", body: "HTML tables can have different sizes for each column, row or the entire table. Use the style attribute with the width or height properties to specify the size of a table, row or column:", code: `<table style="width:100%">\n  <tr>\n    <th style="width:70%">Firstname</th>\n    <th>Lastname</th>\n    <th>Age</th>\n  </tr>\n</table>`, language: "html" },
      { heading: "HTML Table Headers", body: "By default, the text in <th> elements are bold and centered. Table headers can also be used for the entire row:", code: `<table>\n  <tr>\n    <th>Firstname</th>\n    <th>Lastname</th>\n    <th>Age</th>\n  </tr>\n</table>`, language: "html" },
      { heading: "HTML Table Colspan & Rowspan", body: "HTML tables can have cells that span over multiple rows and/or columns.", code: `<table>\n  <tr>\n    <th colspan="2">Name</th>\n    <th>Age</th>\n  </tr>\n  <tr>\n    <td>Jill</td>\n    <td>Smith</td>\n    <td>43</td>\n  </tr>\n</table>`, language: "html" },
    ],
  },

  "html/forms": {
    title: "HTML Forms",
    intro: "An HTML form is used to collect user input. The user input is most often sent to a server for processing.",
    sections: [
      { heading: "The <form> Element", body: "The HTML <form> element is used to create an HTML form for user input. The <form> element is a container for different types of input elements, such as: text fields, checkboxes, radio buttons, submit buttons, etc.", code: `<form>\n  <label for="fname">First name:</label><br>\n  <input type="text" id="fname" name="fname"><br>\n  <label for="lname">Last name:</label><br>\n  <input type="text" id="lname" name="lname">\n</form>`, language: "html" },
      { heading: "The <input> Element", body: "The HTML <input> element is the most used form element. An <input> element can be displayed in many ways, depending on the type attribute.", table: { headers: ["Type", "Description"], rows: [["<input type='text'>", "Displays a single-line text input field"], ["<input type='radio'>", "Displays a radio button (for selecting one of many choices)"], ["<input type='checkbox'>", "Displays a checkbox (for selecting zero or more of many choices)"], ["<input type='submit'>", "Displays a submit button (for submitting the form)"], ["<input type='button'>", "Displays a clickable button"]] } },
      { heading: "Text Fields", body: "The <input type='text'> defines a single-line input field for text input.", code: `<form>\n  <label for="fname">First name:</label><br>\n  <input type="text" id="fname" name="fname"><br>\n  <label for="lname">Last name:</label><br>\n  <input type="text" id="lname" name="lname" value="Doe">\n</form>`, language: "html" },
      { heading: "The action Attribute", body: "The action attribute defines the action to be performed when the form is submitted. Usually, the form data is sent to a file on the server when the user clicks on the submit button.", code: `<form action="/action_page.php">\n  <label for="fname">First name:</label><br>\n  <input type="text" id="fname" name="fname" value="John"><br>\n  <input type="submit" value="Submit">\n</form>`, language: "html" },
      { heading: "The method Attribute", body: "The method attribute specifies the HTTP method to be used when submitting the form data. The form-data can be sent as URL variables (with method='get') or as HTTP post transaction (with method='post').", code: `<form action="/action_page.php" method="get">\n  ...\n</form>\n\n<form action="/action_page.php" method="post">\n  ...\n</form>`, language: "html" },
    ],
  },

  "html/canvas": {
    title: "HTML Canvas",
    intro: "The HTML <canvas> element is used to draw graphics on a web page.",
    sections: [
      { heading: "What is HTML Canvas?", body: "The HTML <canvas> element is used to draw graphics, on the fly, via JavaScript. The <canvas> element is only a container for graphics. You must use JavaScript to actually draw the graphics. Canvas has several methods for drawing paths, boxes, circles, text, and adding images.", code: `<canvas id="myCanvas" width="200" height="100"></canvas>`, language: "html" },
      { heading: "Draw a Line", body: "If we draw a straight line on a canvas, we use the following methods:", code: `var c = document.getElementById("myCanvas");\nvar ctx = c.getContext("2d");\nctx.moveTo(0, 0);\nctx.lineTo(200, 100);\nctx.stroke();`, language: "javascript" },
      { heading: "Draw a Circle", body: "To draw a circle on a canvas, use the arc() method:", code: `var c = document.getElementById("myCanvas");\nvar ctx = c.getContext("2d");\nctx.beginPath();\nctx.arc(95, 50, 40, 0, 2 * Math.PI);\nctx.stroke();`, language: "javascript" },
      { heading: "Draw Text", body: "To draw text on a canvas, the most important property and methods are:", list: ["font - defines the font properties for the text", "fillText(text,x,y) - Draws 'filled' text on the canvas", "strokeText(text,x,y) - Draws text on the canvas (no fill)"], code: `var c = document.getElementById("myCanvas");\nvar ctx = c.getContext("2d");\nctx.font = "30px Arial";\nctx.fillText("Hello World", 10, 50);`, language: "javascript" },
      { heading: "Canvas Gradients", body: "Gradients can be used to fill rectangles, circles, lines, text, etc. Shapes on the canvas are not limited to solid colors.", code: `var c = document.getElementById("myCanvas");\nvar ctx = c.getContext("2d");\nvar grd = ctx.createLinearGradient(0, 0, 200, 0);\ngrd.addColorStop(0, "red");\ngrd.addColorStop(1, "white");\nctx.fillStyle = grd;\nctx.fillRect(10, 10, 150, 80);`, language: "javascript" },
    ],
  },

  "html/svg": {
    title: "HTML SVG",
    intro: "SVG defines vector-based graphics in XML format.",
    sections: [
      { heading: "What is SVG?", body: "SVG stands for Scalable Vector Graphics. SVG defines vector-based graphics in XML format. SVG graphics do NOT lose any quality if they are zoomed or resized. Every element and every attribute in SVG files can be animated.", list: ["SVG is a web standard", "SVG images can be created and edited with any text editor", "SVG images can be searched, indexed, scripted, and compressed", "SVG images are scalable", "SVG images can be printed with high quality at any resolution", "SVG images are zoomable", "SVG graphics do NOT lose any quality if they are zoomed or resized"] },
      { heading: "SVG Circle", body: "Draw a circle:", code: `<!DOCTYPE html>\n<html>\n<body>\n\n<svg width="100" height="100">\n  <circle cx="50" cy="50" r="40" stroke="green"\n  stroke-width="4" fill="yellow" />\n</svg>\n\n</body>\n</html>`, language: "html" },
      { heading: "SVG Rectangle", body: "", code: `<svg width="400" height="100">\n  <rect width="400" height="100"\n  style="fill:rgb(0,0,255);stroke-width:10;\n  stroke:rgb(0,0,0)" />\n</svg>`, language: "html" },
      { heading: "SVG Line", body: "", code: `<svg height="210" width="500">\n  <line x1="0" y1="0" x2="200" y2="200"\n  style="stroke:rgb(255,0,0);stroke-width:2" />\n</svg>`, language: "html" },
      { heading: "Differences Between SVG and Canvas", body: "", table: { headers: ["SVG", "Canvas"], rows: [["Vector based (composed of shapes)", "Raster based (composed of pixel)"], ["Multiple graphical elements, which become the part of the page's DOM", "Single element similar to <img> in behavior. Canvas diagram can be saved to PNG or JPG format"], ["Modified through script and CSS", "Modified through script only"], ["Good text rendering capabilities", "Poor text rendering capabilities"], ["Gives better performance with smaller number of objects or larger surface", "Gives better performance with smaller surface or larger number of objects"], ["Better scalability. Can be printed with high quality at any resolution.", "Poor scalability. Not suitable for printing on higher resolution."]] } },
    ],
  },

  "html/semantics": {
    title: "HTML Semantic Elements",
    intro: "Semantic elements = elements with a meaning. A semantic element clearly describes its meaning to both the browser and the developer.",
    sections: [
      { heading: "What are Semantic Elements?", body: "A semantic element clearly describes its meaning to both the browser and the developer. Examples of non-semantic elements: <div> and <span> - Tells nothing about its content. Examples of semantic elements: <form>, <table>, and <article> - Clearly defines its content." },
      { heading: "Semantic Elements in HTML", body: "Many web sites contain HTML code like: <div id='nav'> <div class='header'> <div id='footer'> to indicate navigation, header, and footer. In HTML there are some semantic elements that can be used to define different parts of a web page:", list: ["<article>", "<aside>", "<details>", "<figcaption>", "<figure>", "<footer>", "<header>", "<main>", "<mark>", "<nav>", "<section>", "<summary>", "<time>"] },
      { heading: "HTML <section> Element", body: "The <section> element defines a section in a document. A section is a thematic grouping of content, typically with a heading.", code: `<section>\n  <h1>WWF</h1>\n  <p>The World Wide Fund for Nature (WWF) is an international organization working on issues regarding the conservation, research and restoration of the environment, formerly named the World Wildlife Fund. WWF was founded in 1961.</p>\n</section>`, language: "html" },
      { heading: "HTML <article> Element", body: "The <article> element specifies independent, self-contained content. An article should make sense on its own, and it should be possible to distribute it independently from the rest of the web site.", code: `<article>\n  <h2>Google Chrome</h2>\n  <p>Google Chrome is a web browser developed by Google, released in 2008. Chrome is the world's most popular web browser today!</p>\n</article>`, language: "html" },
      { heading: "HTML <header> Element", body: "The <header> element represents a container for introductory content or a set of navigational links. It typically contains: one or more heading elements (<h1> - <h6>), logo or icon, authorship information.", code: `<article>\n  <header>\n    <h1>What Does WWF Do?</h1>\n    <p>WWF's mission:</p>\n  </header>\n  <p>WWF's mission is to stop the degradation of our planet's natural environment.</p>\n</article>`, language: "html" },
      { heading: "HTML <footer> Element", body: "The <footer> element defines a footer for a document or section. A <footer> element typically contains: authorship information, copyright information, contact information, sitemap, back to top links, related documents.", code: `<footer>\n  <p>Author: Hege Refsnes</p>\n  <p><a href="mailto:hege@example.com">hege@example.com</a></p>\n</footer>`, language: "html" },
      { heading: "HTML <nav> Element", body: "The <nav> element defines a set of navigation links.", code: `<nav>\n  <a href="/html/">HTML</a> |\n  <a href="/css/">CSS</a> |\n  <a href="/js/">JavaScript</a>\n</nav>`, language: "html" },
      { heading: "HTML <aside> Element", body: "The <aside> element defines some content aside from the content it is placed in (like a sidebar). The <aside> content should be indirectly related to the surrounding content.", code: `<p>My family and I visited The Epcot center this summer. The weather was nice, and Epcot was amazing! I had a great summer together with my family!</p>\n\n<aside>\n  <h4>Epcot Center</h4>\n  <p>Epcot is a theme park at Walt Disney World Resort.</p>\n</aside>`, language: "html" },
    ],
  },
};

// ─── CSS CONTENT ─────────────────────────────────────────────────────────────

export const cssContent: Record<string, TopicContent> = {
  "css/home": {
    title: "CSS Tutorial",
    intro: "CSS is the language we use to style an HTML document. CSS describes how HTML elements should be displayed.",
    sections: [
      { heading: "What is CSS?", body: "CSS stands for Cascading Style Sheets. CSS describes how HTML elements are to be displayed on screen, paper, or in other media. CSS saves a lot of work. It can control the layout of multiple web pages all at once. External stylesheets are stored in CSS files." },
      { heading: "CSS Syntax", body: "A CSS rule consists of a selector and a declaration block:", code: `h1 {\n  color: blue;\n  font-size: 12px;\n}`, language: "css" },
      { heading: "CSS Example", body: "In this example all <p> elements will be center-aligned, with a red text color:", code: `p {\n  color: red;\n  text-align: center;\n}`, language: "css" },
    ],
  },

  "css/syntax": {
    title: "CSS Syntax",
    intro: "A CSS rule consists of a selector and a declaration block.",
    sections: [
      { heading: "CSS Syntax", body: "The selector points to the HTML element you want to style. The declaration block contains one or more declarations separated by semicolons. Each declaration includes a CSS property name and a value, separated by a colon. Multiple CSS declarations are separated with semicolons, and declaration blocks are surrounded by curly braces.", code: `p {\n  color: red;\n  text-align: center;\n}`, language: "css" },
      { heading: "Example Explained", body: "", list: ["p is a selector in CSS (it points to the HTML element you want to style: <p>).", "color is a property, and red is the property value", "text-align is a property, and center is the property value"] },
    ],
  },

  "css/selectors": {
    title: "CSS Selectors",
    intro: "A CSS selector selects the HTML element(s) you want to style.",
    sections: [
      { heading: "CSS Selectors", body: "CSS selectors are used to 'find' (or select) the HTML elements you want to style. We can divide CSS selectors into five categories:", list: ["Simple selectors (select elements based on name, id, class)", "Combinator selectors (select elements based on a specific relationship between them)", "Pseudo-class selectors (select elements based on a certain state)", "Pseudo-elements selectors (select and style a part of an element)", "Attribute selectors (select elements based on an attribute or attribute value)"] },
      { heading: "The CSS element Selector", body: "The element selector selects HTML elements based on the element name.", code: `p {\n  text-align: center;\n  color: red;\n}`, language: "css" },
      { heading: "The CSS id Selector", body: "The id selector uses the id attribute of an HTML element to select a specific element. The id of an element is unique within a page, so the id selector is used to select one unique element. To select an element with a specific id, write a hash (#) character, followed by the id of the element.", code: `#para1 {\n  text-align: center;\n  color: red;\n}`, language: "css" },
      { heading: "The CSS class Selector", body: "The class selector selects HTML elements with a specific class attribute. To select elements with a specific class, write a period (.) character, followed by the class name.", code: `.center {\n  text-align: center;\n  color: red;\n}`, language: "css" },
      { heading: "The CSS Universal Selector", body: "The universal selector (*) selects all HTML elements on the page.", code: `* {\n  text-align: center;\n  color: blue;\n}`, language: "css" },
      { heading: "The CSS Grouping Selector", body: "The grouping selector selects all the HTML elements with the same style definitions.", code: `h1, h2, p {\n  text-align: center;\n  color: red;\n}`, language: "css" },
    ],
  },

  "css/box-model": {
    title: "CSS Box Model",
    intro: "All HTML elements can be considered as boxes. In CSS, the term 'box model' is used when talking about design and layout.",
    sections: [
      { heading: "The CSS Box Model", body: "The CSS box model is essentially a box that wraps around every HTML element. It consists of: margins, borders, padding, and the actual content. The image below illustrates the box model:", list: ["Content - The content of the box, where text and images appear", "Padding - Clears an area around the content. The padding is transparent", "Border - A border that goes around the padding and content", "Margin - Clears an area outside the border. The margin is transparent"] },
      { heading: "Width and Height of an Element", body: "In order to set the width and height of an element correctly in all browsers, you need to know how the box model works.", code: `div {\n  width: 300px;\n  border: 15px solid green;\n  padding: 50px;\n  margin: 20px;\n}`, language: "css" },
      { heading: "Box Model Calculation", body: "Total element width = width + left padding + right padding + left border + right border + left margin + right margin. Total element height = height + top padding + bottom padding + top border + bottom border + top margin + bottom margin.", note: "The box-sizing: border-box property includes padding and border in the element's total width and height." },
    ],
  },

  "css/flexbox-intro": {
    title: "CSS Flexbox",
    intro: "The Flexible Box Layout Module, makes it easier to design flexible responsive layout structure without using float or positioning.",
    sections: [
      { heading: "CSS Flexbox Layout Module", body: "Before the Flexbox Layout module, there were four layout modes: Block, for sections in a webpage. Inline, for text. Table, for two-dimensional table data. Positioned, for explicit position of an element. The Flexible Box Layout Module, makes it easier to design flexible responsive layout structure without using float or positioning.", code: `.flex-container {\n  display: flex;\n  flex-wrap: nowrap;\n  background-color: DodgerBlue;\n}\n\n.flex-container > div {\n  background-color: #f1f1f1;\n  width: 100px;\n  margin: 10px;\n  text-align: center;\n  line-height: 75px;\n  font-size: 30px;\n}`, language: "css" },
      { heading: "Flexbox Properties", body: "", table: { headers: ["Property", "Description"], rows: [["display", "Specifies the type of box used for an HTML element"], ["flex-direction", "Specifies the direction of the flexible items inside a flex container"], ["justify-content", "Horizontally aligns the flex items when the items do not use all available space on the main-axis"], ["align-items", "Vertically aligns the flex items when the items do not use all available space on the cross-axis"], ["flex-wrap", "Specifies whether the flex items should wrap or not, if there is not enough room for them on one flex line"], ["align-content", "Modifies the behavior of the flex-wrap property. It is similar to align-items, but instead of aligning flex items, it aligns flex lines"], ["flex-flow", "A shorthand property for flex-direction and flex-wrap"], ["order", "Specifies the order of a flexible item relative to the rest of the flex items inside the same container"], ["align-self", "Used on flex items. Overrides the container's align-items property"], ["flex", "A shorthand property for the flex-grow, flex-shrink, and the flex-basis properties"]] } },
    ],
  },

  "css/grid-intro": {
    title: "CSS Grid Layout",
    intro: "The CSS Grid Layout Module offers a grid-based layout system, with rows and columns, making it easier to design web pages without having to use floats and positioning.",
    sections: [
      { heading: "CSS Grid Layout Module", body: "The CSS Grid Layout Module offers a grid-based layout system, with rows and columns. A grid layout consists of a parent element, with one or more child elements.", code: `.grid-container {\n  display: grid;\n  grid-template-columns: auto auto auto;\n  background-color: #2196F3;\n  padding: 10px;\n}\n\n.grid-item {\n  background-color: rgba(255, 255, 255, 0.8);\n  border: 1px solid rgba(0, 0, 0, 0.8);\n  padding: 20px;\n  font-size: 30px;\n  text-align: center;\n}`, language: "css" },
      { heading: "Grid Container Properties", body: "", list: ["grid-template-columns: Defines the number (and the widths) of columns", "grid-template-rows: Defines the height of each row", "justify-content: Aligns the whole grid inside the container", "align-content: Vertically aligns the whole grid inside the container", "grid-template-areas: Specifies how to display columns and rows, using named grid items", "gap: Sets the gap between the rows and columns"] },
    ],
  },

  "css/animations": {
    title: "CSS Animations",
    intro: "CSS animations allow animation of HTML elements without using JavaScript.",
    sections: [
      { heading: "What are CSS Animations?", body: "An animation lets an element gradually change from one style to another. You can change as many CSS properties you want, as many times as you want. To use CSS animation, you must first specify some keyframes for the animation. Keyframes hold what styles the element will have at certain times.", code: `/* The animation code */\n@keyframes example {\n  from {background-color: red;}\n  to {background-color: yellow;}\n}\n\n/* The element to apply the animation to */\ndiv {\n  width: 100px;\n  height: 100px;\n  background-color: red;\n  animation-name: example;\n  animation-duration: 4s;\n}`, language: "css" },
      { heading: "CSS Animation Properties", body: "", table: { headers: ["Property", "Description"], rows: [["@keyframes", "Specifies the animation code"], ["animation", "A shorthand property for all the animation properties"], ["animation-delay", "Specifies a delay for the start of an animation"], ["animation-direction", "Specifies whether an animation should be played forwards, backwards or in alternate cycles"], ["animation-duration", "Specifies how long time an animation should take to complete one cycle"], ["animation-fill-mode", "Specifies a style for the element when the animation is not playing"], ["animation-iteration-count", "Specifies the number of times an animation should be played"], ["animation-name", "Specifies the name of the @keyframes animation"], ["animation-play-state", "Specifies whether the animation is running or paused"], ["animation-timing-function", "Specifies the speed curve of the animation"]] } },
    ],
  },
};

// ─── JAVASCRIPT CONTENT ──────────────────────────────────────────────────────

export const jsContent: Record<string, TopicContent> = {
  "javascript/home": {
    title: "JavaScript Tutorial",
    intro: "JavaScript is the world's most popular programming language. JavaScript is the programming language of the Web.",
    sections: [
      { heading: "Why Study JavaScript?", body: "JavaScript is one of the 3 languages all web developers must learn: HTML to define the content of web pages. CSS to specify the layout of web pages. JavaScript to program the behavior of web pages.", code: `document.getElementById("demo").innerHTML = "Hello JavaScript";`, language: "javascript" },
      { heading: "JavaScript Can Change HTML Content", body: "One of many JavaScript HTML methods is getElementById(). The example below 'finds' an HTML element (with id='demo'), and changes the element content (innerHTML) to 'Hello JavaScript':", code: `document.getElementById("demo").innerHTML = "Hello JavaScript";`, language: "javascript" },
      { heading: "JavaScript Can Change HTML Styles", body: "Changing the style of an HTML element, is a variant of changing an HTML attribute:", code: `document.getElementById("demo").style.fontSize = "35px";`, language: "javascript" },
    ],
  },

  "javascript/introduction": {
    title: "JavaScript Introduction",
    intro: "JavaScript can change HTML content, attribute values, HTML styles (CSS), and can hide or show HTML elements.",
    sections: [
      { heading: "JavaScript Can Change HTML Content", body: "One of many JavaScript HTML methods is getElementById().", code: `document.getElementById("demo").innerHTML = "Hello JavaScript";`, language: "javascript" },
      { heading: "JavaScript Can Change HTML Attribute Values", body: "In this example JavaScript changes the value of the src (source) attribute of an image tag:", code: `document.getElementById("myImage").src = "bulbon.gif";`, language: "javascript" },
      { heading: "JavaScript Can Change HTML Styles (CSS)", body: "Changing the style of an HTML element, is a variant of changing an HTML attribute:", code: `document.getElementById("demo").style.fontSize = "35px";`, language: "javascript" },
      { heading: "JavaScript Can Hide HTML Elements", body: "Hiding HTML elements can be done by changing the display style:", code: `document.getElementById("demo").style.display = "none";`, language: "javascript" },
      { heading: "JavaScript Can Show HTML Elements", body: "Showing hidden HTML elements can also be done by changing the display style:", code: `document.getElementById("demo").style.display = "block";`, language: "javascript" },
    ],
  },

  "javascript/syntax": {
    title: "JavaScript Syntax",
    intro: "JavaScript syntax is the set of rules, how JavaScript programs are constructed.",
    sections: [
      { heading: "JavaScript Values", body: "The JavaScript syntax defines two types of values: Fixed values and variable values. Fixed values are called Literals. Variable values are called Variables.", code: `// Fixed value (Literal)\n10.50\n1001\n"John Doe"\n'John Doe'`, language: "javascript" },
      { heading: "JavaScript Variables", body: "In a programming language, variables are used to store data values. JavaScript uses the keywords var, let, and const to declare variables.", code: `let x;\nx = 6;\n\nconst PI = 3.14159;\n\nvar name = "Alice";`, language: "javascript" },
      { heading: "JavaScript Operators", body: "JavaScript uses arithmetic operators ( + - * / ) to compute values. JavaScript uses an assignment operator ( = ) to assign values to variables.", code: `let x = 5;\nlet y = 6;\nlet z = x + y; // z = 11`, language: "javascript" },
      { heading: "JavaScript Comments", body: "Not all JavaScript statements are 'executed'. Code after double slashes // or between /* and */ is treated as a comment. Comments are ignored, and will not be executed:", code: `let x = 5;  // I will be executed\n\n// x = 6;   I will NOT be executed\n\n/* Multi-line\n   comment */`, language: "javascript" },
      { heading: "JavaScript Identifiers / Names", body: "Identifiers are JavaScript names. Identifiers are used to name variables and keywords, and functions. The rules for legal names are the same in most programming languages. A JavaScript name must begin with: A letter (A-Z or a-z), A dollar sign ($), Or an underscore (_).", note: "JavaScript is case-sensitive. The variables lastName and lastname, are two different variables." },
    ],
  },

  "javascript/functions": {
    title: "JavaScript Functions",
    intro: "A JavaScript function is a block of code designed to perform a particular task. A JavaScript function is executed when 'something' invokes it (calls it).",
    sections: [
      { heading: "JavaScript Function Syntax", body: "A JavaScript function is defined with the function keyword, followed by a name, followed by parentheses (). The parentheses may include parameter names separated by commas: (parameter1, parameter2, ...). The code to be executed, by the function, is placed inside curly brackets: {}", code: `function myFunction(p1, p2) {\n  return p1 * p2; // The function returns the product of p1 and p2\n}`, language: "javascript" },
      { heading: "Function Invocation", body: "The code inside the function will execute when 'something' invokes (calls) the function: When an event occurs (when a user clicks a button), When it is invoked (called) from JavaScript code, Automatically (self invoked).", code: `function toCelsius(fahrenheit) {\n  return (5/9) * (fahrenheit-32);\n}\n\nlet value = toCelsius(77);`, language: "javascript" },
      { heading: "The () Operator", body: "Using the example above, toCelsius refers to the function object, and toCelsius() refers to the function result. Accessing a function without () will return the function object instead of the function result.", code: `function toCelsius(f) {\n  return (5/9) * (f-32);\n}\n\n// Returns the function object, not result:\nconsole.log(toCelsius);  \n// Returns the result:\nconsole.log(toCelsius(77));`, language: "javascript" },
      { heading: "Arrow Functions", body: "Arrow functions allow us to write shorter function syntax:", code: `// Old way\nconst x = function(x, y) {\n  return x * y;\n};\n\n// Arrow function\nconst x = (x, y) => x * y;`, language: "javascript" },
    ],
  },

  "javascript/arrays": {
    title: "JavaScript Arrays",
    intro: "An array is a special variable, which can hold more than one value.",
    sections: [
      { heading: "Why Use Arrays?", body: "If you have a list of items (a list of car names, for example), storing the cars in single variables could look like this:", code: `let car1 = "Saab";\nlet car2 = "Volvo";\nlet car3 = "BMW";`, language: "javascript" },
      { heading: "Creating an Array", body: "Using an array literal is the easiest way to create a JavaScript Array.", code: `const array_name = [item1, item2, ...];      \n\nconst cars = ["Saab", "Volvo", "BMW"];\n\n// Or on multiple lines:\nconst cars = [\n  "Saab",\n  "Volvo",\n  "BMW"\n];`, language: "javascript" },
      { heading: "Accessing Array Elements", body: "You access an array element by referring to the index number. Array indexes start with 0. [0] is the first element. [1] is the second element.", code: `const cars = ["Saab", "Volvo", "BMW"];\nlet car = cars[0]; // Saab`, language: "javascript" },
      { heading: "Array Methods", body: "", table: { headers: ["Method", "Description"], rows: [["length", "Returns the number of elements in an array"], ["toString()", "Converts an array to a string of array values"], ["at()", "Returns an indexed element from an array"], ["join()", "Joins all array elements into a string"], ["pop()", "Removes the last element from an array"], ["push()", "Adds a new element to the end of an array"], ["shift()", "Removes the first array element"], ["unshift()", "Adds a new element to the beginning of an array"], ["delete()", "Using delete() leaves undefined holes in the array"], ["concat()", "Creates a new array by merging existing arrays"], ["splice()", "Adds new items to an array at any position"], ["slice()", "Slices out a piece of an array"]] } },
    ],
  },

  "javascript/objects": {
    title: "JavaScript Objects",
    intro: "In real life, objects are things like: a house, a car, a person, a book, a bank account.",
    sections: [
      { heading: "JavaScript Objects", body: "You have already learned that JavaScript variables are containers for data values. This code assigns a simple value (Fiat) to a variable named car: const car = 'Fiat'. Objects are variables too. But objects can contain many values.", code: `const person = {\n  firstName: "John",\n  lastName: "Doe",\n  age: 50,\n  eyeColor: "blue"\n};`, language: "javascript" },
      { heading: "Object Definition", body: "You define (and create) a JavaScript object with an object literal. Spaces and line breaks are not important. An object definition can span multiple lines.", code: `const person = {\n  firstName: "John",\n  lastName: "Doe",\n  age: 50,\n  eyeColor: "blue"\n};\n\n// Accessing Properties:\nconsole.log(person.firstName); // John\nconsole.log(person["lastName"]); // Doe`, language: "javascript" },
      { heading: "Object Methods", body: "Objects can also have methods. Methods are actions that can be performed on objects. Methods are stored in properties as function definitions.", code: `const person = {\n  firstName: "John",\n  lastName: "Doe",\n  fullName: function() {\n    return this.firstName + " " + this.lastName;\n  }\n};\n\nconsole.log(person.fullName()); // John Doe`, language: "javascript" },
      { heading: "The 'this' Keyword", body: "In a function definition, this refers to the 'owner' of the function. In the example above, this is the person object that 'owns' the fullName function.", note: "Note: this is not a variable. It is a keyword. You cannot change the value of this." },
    ],
  },

  "javascript/classes": {
    title: "JavaScript Classes",
    intro: "ECMAScript 2015, also known as ES6, introduced JavaScript Classes. JavaScript Classes are templates for JavaScript Objects.",
    sections: [
      { heading: "JavaScript Class Syntax", body: "Use the keyword class to create a class. Always add a method named constructor():", code: `class ClassName {\n  constructor() { ... }\n}\n\nclass Car {\n  constructor(name, year) {\n    this.name = name;\n    this.year = year;\n  }\n}`, language: "javascript" },
      { heading: "Using a Class", body: "When you have a class, you can use the class to create objects:", code: `class Car {\n  constructor(name, year) {\n    this.name = name;\n    this.year = year;\n  }\n}\n\nconst myCar1 = new Car("Ford", 2014);\nconst myCar2 = new Car("Audi", 2019);`, language: "javascript" },
      { heading: "Class Inheritance", body: "To create a class inheritance, use the extends keyword. A class created with a class inheritance inherits all the methods from another class:", code: `class Car {\n  constructor(brand) {\n    this.carname = brand;\n  }\n  present() {\n    return 'I have a ' + this.carname;\n  }\n}\n\nclass Model extends Car {\n  constructor(brand, mod) {\n    super(brand);\n    this.model = mod;\n  }\n  show() {\n    return this.present() + ', it is a ' + this.model;\n  }\n}\n\nconst myCar = new Model("Ford", "Mustang");\nconsole.log(myCar.show());`, language: "javascript" },
    ],
  },

  "javascript/asynchronous": {
    title: "JavaScript Asynchronous",
    intro: "'I will finish later!' — Functions running in parallel with other functions are called asynchronous.",
    sections: [
      { heading: "Synchronous vs Asynchronous", body: "In a synchronous model, things happen one at a time. When you call a function that performs a long-running action, it returns only when the action has finished and it can return the result. This stops your program for the time the action takes. An asynchronous model allows multiple things to happen at the same time." },
      { heading: "Callbacks", body: "A callback is a function passed as an argument to another function. Using a callback, you could call the calculator function (myCalculator) with a callback (myCallback), and let the calculator function run the callback after the calculation is finished:", code: `function myCalculator(num1, num2, myCallback) {\n  let sum = num1 + num2;\n  myCallback(sum);\n}\n\nmyCalculator(5, 5, function(result) {\n  console.log(result); // 10\n});`, language: "javascript" },
      { heading: "Promises", body: "A Promise is a JavaScript object that links 'Producing Code' and 'Consuming Code'. 'Producing Code' can take some time. 'Consuming Code' must wait for the result.", code: `let myPromise = new Promise(function(resolve, reject) {\n  // 'Producing Code' (May take some time)\n\n  let x = 0;\n\n  // some code (try to change x to 5)\n\n  if (x == 0) {\n    resolve("OK");\n  } else {\n    reject("Error");\n  }\n});\n\nmyPromise.then(\n  function(value) { /* code if successful */ },\n  function(error) { /* code if some error */ }\n);`, language: "javascript" },
      { heading: "Async/Await", body: "async and await make promises easier to write. async makes a function return a Promise. await makes a function wait for a Promise.", code: `async function myFunction() {\n  return "Hello";\n}\n\n// is the same as:\nfunction myFunction() {\n  return Promise.resolve("Hello");\n}\n\n// Using await:\nasync function getFile() {\n  let myObj = await fetch("mycar.json");\n  let myText = await myObj.text();\n  console.log(myText);\n}`, language: "javascript" },
    ],
  },

  "javascript/fetch-api": {
    title: "JavaScript Fetch API",
    intro: "The Fetch API interface allows web browser to make HTTP requests to web servers.",
    sections: [
      { heading: "The Fetch API", body: "The Fetch API interface allows web browser to make HTTP requests to web servers. XMLHttpRequest is the old-school way. The Fetch API provides a more modern, promise-based approach for making network requests.", code: `fetch(url)\n  .then(response => response.json())\n  .then(data => console.log(data))\n  .catch(error => console.error('Error:', error));`, language: "javascript" },
      { heading: "Fetch Example", body: "The example below fetches a file and displays the content:", code: `async function getData() {\n  const url = "https://api.example.com/data";\n  try {\n    const response = await fetch(url);\n    if (!response.ok) {\n      throw new Error(\`HTTP error! status: \${response.status}\`);\n    }\n    const json = await response.json();\n    console.log(json);\n  } catch (error) {\n    console.error(error.message);\n  }\n}`, language: "javascript" },
      { heading: "Fetch with POST", body: "To send data with the Fetch API, use the method option:", code: `const response = await fetch(url, {\n  method: "POST",\n  headers: {\n    "Content-Type": "application/json",\n  },\n  body: JSON.stringify(data),\n});`, language: "javascript" },
    ],
  },
};

// ─── SQL CONTENT ─────────────────────────────────────────────────────────────

export const sqlContent: Record<string, TopicContent> = {
  "sql/home": {
    title: "SQL Tutorial",
    intro: "SQL is a standard language for storing, manipulating and retrieving data in databases.",
    sections: [
      { heading: "What is SQL?", body: "SQL stands for Structured Query Language. SQL lets you access and manipulate databases. SQL became a standard of the American National Standards Institute (ANSI) in 1986, and of the International Organization for Standardization (ISO) in 1987." },
      { heading: "What Can SQL do?", body: "", list: ["SQL can execute queries against a database", "SQL can retrieve data from a database", "SQL can insert records in a database", "SQL can update records in a database", "SQL can delete records from a database", "SQL can create new databases", "SQL can create new tables in a database", "SQL can create stored procedures in a database", "SQL can create views in a database", "SQL can set permissions on tables, procedures, and views"] },
      { heading: "SQL is a Standard - BUT....", body: "Although SQL is an ANSI/ISO standard, there are different versions of the SQL language. However, to be compliant with the ANSI standard, they all support at least the major commands (such as SELECT, UPDATE, DELETE, INSERT, WHERE) in a similar manner." },
    ],
  },

  "sql/select": {
    title: "SQL SELECT Statement",
    intro: "The SELECT statement is used to select data from a database.",
    sections: [
      { heading: "The SQL SELECT Statement", body: "The SELECT statement is used to select data from a database. The data returned is stored in a result table, called the result-set.", code: `SELECT column1, column2, ...\nFROM table_name;`, language: "sql" },
      { heading: "Select ALL columns", body: "If you want to return all columns, without specifying every column name, you can use the SELECT * syntax:", code: `SELECT * FROM Customers;`, language: "sql" },
      { heading: "The SQL SELECT DISTINCT Statement", body: "The SELECT DISTINCT statement is used to return only distinct (different) values. Inside a table, a column often contains many duplicate values; and sometimes you only want to list the different (distinct) values.", code: `SELECT DISTINCT column1, column2, ...\nFROM table_name;\n\n-- Example:\nSELECT DISTINCT Country FROM Customers;`, language: "sql" },
    ],
  },

  "sql/where": {
    title: "SQL WHERE Clause",
    intro: "The WHERE clause is used to filter records.",
    sections: [
      { heading: "The SQL WHERE Clause", body: "The WHERE clause is used to filter records. It is used to extract only those records that fulfill a specified condition.", code: `SELECT column1, column2, ...\nFROM table_name\nWHERE condition;\n\n-- Example:\nSELECT * FROM Customers\nWHERE Country='Mexico';`, language: "sql" },
      { heading: "Operators in The WHERE Clause", body: "", table: { headers: ["Operator", "Description"], rows: [["=", "Equal"], [">", "Greater than"], ["<", "Less than"], [">=", "Greater than or equal"], ["<=", "Less than or equal"], ["<>", "Not equal. Note: In some versions of SQL this operator may be written as !="], ["BETWEEN", "Between a certain range"], ["LIKE", "Search for a pattern"], ["IN", "To specify multiple possible values for a column"]] } },
    ],
  },

  "sql/joins": {
    title: "SQL Joins",
    intro: "A JOIN clause is used to combine rows from two or more tables, based on a related column between them.",
    sections: [
      { heading: "Different Types of SQL JOINs", body: "Here are the different types of JOINs in SQL:", list: ["(INNER) JOIN: Returns records that have matching values in both tables", "LEFT (OUTER) JOIN: Returns all records from the left table, and the matched records from the right table", "RIGHT (OUTER) JOIN: Returns all records from the right table, and the matched records from the left table", "FULL (OUTER) JOIN: Returns all records when there is a match in either left or right table"] },
      { heading: "SQL INNER JOIN", body: "The INNER JOIN keyword selects records that have matching values in both tables.", code: `SELECT Orders.OrderID, Customers.CustomerName\nFROM Orders\nINNER JOIN Customers ON Orders.CustomerID = Customers.CustomerID;`, language: "sql" },
      { heading: "SQL LEFT JOIN", body: "The LEFT JOIN keyword returns all records from the left table (table1), and the matching records from the right table (table2). The result is 0 records from the right side, if there is no match.", code: `SELECT column_name(s)\nFROM table1\nLEFT JOIN table2\nON table1.column_name = table2.column_name;\n\n-- Example:\nSELECT Customers.CustomerName, Orders.OrderID\nFROM Customers\nLEFT JOIN Orders ON Customers.CustomerID = Orders.CustomerID;`, language: "sql" },
      { heading: "SQL RIGHT JOIN", body: "The RIGHT JOIN keyword returns all records from the right table (table2), and the matching records from the left table (table1). The result is 0 records from the left side, if there is no match.", code: `SELECT column_name(s)\nFROM table1\nRIGHT JOIN table2\nON table1.column_name = table2.column_name;`, language: "sql" },
    ],
  },

  "sql/group-by": {
    title: "SQL GROUP BY Statement",
    intro: "The GROUP BY statement groups rows that have the same values into summary rows.",
    sections: [
      { heading: "The SQL GROUP BY Statement", body: "The GROUP BY statement groups rows that have the same values into summary rows, like 'find the number of customers in each country'. The GROUP BY statement is often used with aggregate functions (COUNT(), MAX(), MIN(), SUM(), AVG()) to group the result-set by one or more columns.", code: `SELECT column_name(s)\nFROM table_name\nWHERE condition\nGROUP BY column_name(s)\nORDER BY column_name(s);\n\n-- Example:\nSELECT COUNT(CustomerID), Country\nFROM Customers\nGROUP BY Country;`, language: "sql" },
      { heading: "GROUP BY With JOIN", body: "", code: `SELECT Shippers.ShipperName, COUNT(Orders.OrderID) AS NumberOfOrders\nFROM Orders\nLEFT JOIN Shippers ON Orders.ShipperID = Shippers.ShipperID\nGROUP BY ShipperName;`, language: "sql" },
    ],
  },

  "sql/stored-procedures": {
    title: "SQL Stored Procedures",
    intro: "A stored procedure is a prepared SQL code that you can save, so the code can be reused over and over again.",
    sections: [
      { heading: "Stored Procedure Syntax", body: "So if you have an SQL query that you write over and over again, save it as a stored procedure, and then just call it to execute it. You can also pass parameters to a stored procedure, so that the stored procedure can act based on the parameter value(s) that is passed.", code: `CREATE PROCEDURE procedure_name\nAS\nsql_statement\nGO;\n\n-- Execute a Stored Procedure:\nEXEC procedure_name;`, language: "sql" },
      { heading: "Stored Procedure With One Parameter", body: "", code: `CREATE PROCEDURE SelectAllCustomers @City nvarchar(30)\nAS\nSELECT * FROM Customers WHERE City = @City\nGO;\n\n-- Execute:\nEXEC SelectAllCustomers @City = 'London';`, language: "sql" },
      { heading: "Stored Procedure With Multiple Parameters", body: "", code: `CREATE PROCEDURE SelectAllCustomers @City nvarchar(30), @PostalCode nvarchar(10)\nAS\nSELECT * FROM Customers WHERE City = @City AND PostalCode = @PostalCode\nGO;\n\n-- Execute:\nEXEC SelectAllCustomers @City = 'London', @PostalCode = 'WA1 1DP';`, language: "sql" },
    ],
  },
};

// ─── PYTHON CONTENT ────────────────────────────────────────────────────────

export const pythonContent: Record<string, TopicContent> = {
  "python/home": {
    title: "Python Tutorial",
    intro: "Python is a popular programming language. Python can be used on a server to create web applications.",
    sections: [
      { heading: "What is Python?", body: "Python is a popular programming language. It was created by Guido van Rossum, and released in 1991. It is used for: web development (server-side), software development, mathematics, system scripting." },
      { heading: "What can Python do?", body: "", list: ["Python can be used on a server to create web applications.", "Python can be used alongside software to create workflows.", "Python can connect to database systems. It can also read and modify files.", "Python can be used to handle big data and perform complex mathematics.", "Python can be used for rapid prototyping, or for production-ready software development."] },
      { heading: "Good to know", body: "", list: ["The most recent major version of Python is Python 3", "Python was designed for readability", "Python has a simple syntax similar to the English language", "Python uses new lines to complete a command", "Python relies on indentation, using whitespace, to define scope"] },
    ],
  },

  "python/intro": {
    title: "Python Introduction",
    intro: "Python is a popular programming language. Python can be used for: web development, software development, mathematics, system scripting.",
    sections: [
      { heading: "Python Syntax compared to other programming languages", body: "", list: ["Python was designed for readability, and has some similarities to the English language with influence from mathematics.", "Python uses new lines to complete a command, as opposed to other programming languages which often use semicolons or parentheses.", "Python relies on indentation, using whitespace, to define scope; such as the scope of loops, functions and classes. Other programming languages often use curly-brackets for this purpose."] },
      { heading: "Python Install", body: "Many PCs and Macs will have python already installed. To check if you have python installed on a Windows PC, search in the start bar for Python or run the following on the Command Line (cmd.exe):", code: `python --version`, language: "bash" },
      { heading: "Python Quickstart", body: "Python is an interpreted programming language, this means that as a developer you write Python (.py) files in a text editor and then put those files into the python interpreter to be executed. The way to run a python file is like this on the command line:", code: `python helloworld.py`, language: "bash" },
    ],
  },

  "python/syntax": {
    title: "Python Syntax",
    intro: "Python syntax can be executed by writing directly in the Command Line, or by creating a python file on the server.",
    sections: [
      { heading: "Python Indentation", body: "Indentation refers to the spaces at the beginning of a code line. Where in other programming languages the indentation in code is for readability only, the indentation in Python is very important. Python uses indentation to indicate a block of code.", code: `if 5 > 2:\n  print("Five is greater than two!")`, language: "python" },
      { heading: "Python Variables", body: "In Python, variables are created when you assign a value to it:", code: `x = 5\ny = "Hello, World!"`, language: "python" },
      { heading: "Python Comments", body: "Comments can be used to explain Python code, make the code more readable, and to prevent execution when testing code. Comments start with a #.", code: `# This is a comment\nprint("Hello, World!")  # This is also a comment`, language: "python" },
    ],
  },

  "python/variables": {
    title: "Python Variables",
    intro: "Variables are containers for storing data values.",
    sections: [
      { heading: "Creating Variables", body: "Python has no command for declaring a variable. A variable is created the moment you first assign a value to it.", code: `x = 5\ny = "John"\nprint(x)\nprint(y)`, language: "python" },
      { heading: "Variable Names", body: "A variable can have a short name (like x and y) or a more descriptive name (age, carname, total_volume). Rules for Python variables:", list: ["A variable name must start with a letter or the underscore character", "A variable name cannot start with a number", "A variable name can only contain alpha-numeric characters and underscores (A-z, 0-9, and _ )", "Variable names are case-sensitive (age, Age and AGE are three different variables)", "A variable name cannot be any of the Python keywords"] },
      { heading: "Many Values to Multiple Variables", body: "Python allows you to assign values to multiple variables in one line:", code: `x, y, z = "Orange", "Banana", "Cherry"\nprint(x)\nprint(y)\nprint(z)`, language: "python" },
      { heading: "One Value to Multiple Variables", body: "And you can assign the same value to multiple variables in one line:", code: `x = y = z = "Orange"\nprint(x)\nprint(y)\nprint(z)`, language: "python" },
      { heading: "Global Variables", body: "Variables that are created outside of a function (as in all of the examples above) are known as global variables. Global variables can be used by everyone, both inside of functions and outside.", code: `x = "awesome"\n\ndef myfunc():\n  print("Python is " + x)\n\nmyfunc()`, language: "python" },
    ],
  },

  "python/lists": {
    title: "Python Lists",
    intro: "Lists are used to store multiple items in a single variable.",
    sections: [
      { heading: "Python Lists", body: "Lists are used to store multiple items in a single variable. Lists are one of 4 built-in data types in Python used to store collections of data, the other 3 are Tuple, Set, and Dictionary, all with different qualities and usage.", code: `thislist = ["apple", "banana", "cherry"]\nprint(thislist)`, language: "python" },
      { heading: "List Items", body: "List items are ordered, changeable, and allow duplicate values. List items are indexed, the first item has index [0], the second item has index [1] etc.", note: "Lists allow duplicate values. When we say that lists are ordered, it means that the items have a defined order, and that order will not change." },
      { heading: "Access Items", body: "List items are indexed and you can access them by referring to the index number:", code: `thislist = ["apple", "banana", "cherry"]\nprint(thislist[1])  # banana\n\n# Negative indexing means start from the end:\nprint(thislist[-1])  # cherry`, language: "python" },
      { heading: "List Methods", body: "", table: { headers: ["Method", "Description"], rows: [["append()", "Adds an element at the end of the list"], ["clear()", "Removes all the elements from the list"], ["copy()", "Returns a copy of the list"], ["count()", "Returns the number of elements with the specified value"], ["extend()", "Add the elements of a list (or any iterable), to the end of the current list"], ["index()", "Returns the index of the first element with the specified value"], ["insert()", "Adds an element at the specified position"], ["pop()", "Removes the element at the specified position"], ["remove()", "Removes the item with the specified value"], ["reverse()", "Reverses the order of the list"], ["sort()", "Sorts the list"]] } },
    ],
  },

  "python/functions": {
    title: "Python Functions",
    intro: "A function is a block of code which only runs when it is called.",
    sections: [
      { heading: "Creating a Function", body: "In Python a function is defined using the def keyword:", code: `def my_function():\n  print("Hello from a function")`, language: "python" },
      { heading: "Calling a Function", body: "To call a function, use the function name followed by parenthesis:", code: `def my_function():\n  print("Hello from a function")\n\nmy_function()`, language: "python" },
      { heading: "Arguments", body: "Information can be passed into functions as arguments. Arguments are specified after the function name, inside the parentheses. You can add as many arguments as you want, just separate them with a comma.", code: `def my_function(fname):\n  print(fname + " Refsnes")\n\nmy_function("Emil")\nmy_function("Tobias")\nmy_function("Linus")`, language: "python" },
      { heading: "Return Values", body: "To let a function return a value, use the return statement:", code: `def my_function(x):\n  return 5 * x\n\nprint(my_function(3))  # 15\nprint(my_function(5))  # 25`, language: "python" },
      { heading: "Lambda", body: "A lambda function is a small anonymous function. A lambda function can take any number of arguments, but can only have one expression.", code: `x = lambda a : a + 10\nprint(x(5))  # 15\n\n# Multiple arguments:\nx = lambda a, b : a * b\nprint(x(5, 6))  # 30`, language: "python" },
    ],
  },

  "python/oop": {
    title: "Python OOP",
    intro: "Python is an object oriented programming language. Almost everything in Python is an object, with its properties and methods.",
    sections: [
      { heading: "Python Classes and Objects", body: "Python is an object oriented programming language. Almost everything in Python is an object, with its properties and methods. A Class is like an object constructor, or a 'blueprint' for creating objects.", code: `class MyClass:\n  x = 5\n\np1 = MyClass()\nprint(p1.x)`, language: "python" },
      { heading: "The __init__() Function", body: "The examples above are classes and objects in their simplest form, and are not really useful in real life applications. To understand the meaning of classes we have to understand the built-in __init__() function. All classes have a function called __init__(), which is always executed when the class is being initiated.", code: `class Person:\n  def __init__(self, name, age):\n    self.name = name\n    self.age = age\n\np1 = Person("John", 36)\nprint(p1.name)  # John\nprint(p1.age)   # 36`, language: "python" },
      { heading: "Object Methods", body: "Objects can also contain methods. Methods in objects are functions that belong to the object.", code: `class Person:\n  def __init__(self, name, age):\n    self.name = name\n    self.age = age\n\n  def myfunc(self):\n    print("Hello my name is " + self.name)\n\np1 = Person("John", 36)\np1.myfunc()`, language: "python" },
      { heading: "Python Inheritance", body: "Inheritance allows us to define a class that inherits all the methods and properties from another class. Parent class is the class being inherited from, also called base class. Child class is the class that inherits from another class, also called derived class.", code: `class Person:\n  def __init__(self, fname, lname):\n    self.firstname = fname\n    self.lastname = lname\n\n  def printname(self):\n    print(self.firstname, self.lastname)\n\nclass Student(Person):\n  pass\n\nx = Student("Mike", "Olsen")\nx.printname()`, language: "python" },
    ],
  },

  "python/ml-intro": {
    title: "Machine Learning - Getting Started",
    intro: "Machine Learning is making the computer learn from studying data and statistics.",
    sections: [
      { heading: "What is Machine Learning?", body: "Machine Learning is a step into the direction of artificial intelligence (AI). Machine Learning is a program that analyses data and learns to predict the outcome. Where to Start? In this tutorial we will go back to mathematics and study statistics, and how to calculate important numbers based on data sets." },
      { heading: "Data Set", body: "In the mind of a computer, a data set is any collection of data. It can be anything from an array to a complete database. By looking at the data set, we can see that the average age is 77.4, the age in the middle is 80 (median), and the most common age is 78 (mode).", code: `import numpy\nages = [5, 31, 43, 48, 50, 41, 7, 11, 15, 39, 80, 82, 32, 2, 8, 6, 25, 36, 27, 61, 31]\nmean = numpy.mean(ages)\nprint(mean)`, language: "python" },
      { heading: "Types of Machine Learning", body: "", list: ["Supervised Learning: The algorithm is trained on labeled data, meaning the training data includes both inputs and expected outputs.", "Unsupervised Learning: The algorithm is trained on unlabeled data, finding hidden patterns or intrinsic structures.", "Reinforcement Learning: The algorithm learns by interacting with an environment, receiving rewards for correct actions."] },
    ],
  },

  "python/dsa": {
    title: "Python DSA - Data Structures and Algorithms",
    intro: "Data Structures and Algorithms (DSA) are fundamental concepts in computer science.",
    sections: [
      { heading: "What is DSA?", body: "Data Structures and Algorithms (DSA) goes through how to think when trying to solve various problems and how to systematically do it. DSA is a branch of Computer Science that focuses on: Understanding what problems we try to solve, Why data structures and algorithms are needed, How to implement various data structures and algorithms." },
      { heading: "Data Structures", body: "A data structure is a way to organize and store data, so that it can be accessed and modified efficiently. Common data structures:", list: ["Arrays - Store elements in contiguous memory locations", "Linked Lists - Elements connected via pointers", "Stacks - Last In First Out (LIFO) structure", "Queues - First In First Out (FIFO) structure", "Hash Tables - Key-value pair storage", "Trees - Hierarchical data structure", "Graphs - Network of nodes and edges"] },
      { heading: "Algorithms", body: "An algorithm is a set of step-by-step instructions to solve a problem. Common algorithm types:", list: ["Sorting: Bubble Sort, Selection Sort, Insertion Sort, Quick Sort, Merge Sort", "Searching: Linear Search, Binary Search", "Graph Algorithms: BFS, DFS", "Dynamic Programming"] },
    ],
  },
};

// ─── JAVA CONTENT ────────────────────────────────────────────────────────────

export const javaContent: Record<string, TopicContent> = {
  "java/home": {
    title: "Java Tutorial",
    intro: "Java is a popular programming language. Java is used to develop mobile apps, web apps, desktop apps, games and much more.",
    sections: [
      { heading: "What is Java?", body: "Java is a popular programming language, created in 1995. It is owned by Oracle, and more than 3 billion devices run Java. It is used for: Mobile applications (specially Android apps), Desktop applications, Web applications, Web servers and application servers, Games, Database connection, And much, much more!" },
      { heading: "Why Use Java?", body: "", list: ["Java works on different platforms (Windows, Mac, Linux, Raspberry Pi, etc.)", "It is one of the most popular programming language in the world", "It has a large demand in the current job market", "It is easy to learn and simple to use", "It is open-source and free", "It is secure, fast and powerful", "It has a huge community support", "Java is an object oriented language which gives a clear structure to programs"] },
    ],
  },

  "java/syntax": {
    title: "Java Syntax",
    intro: "In the previous chapter, we created a Java file called Main.java, and we used the following code to print 'Hello World' to the screen.",
    sections: [
      { heading: "Java Syntax", body: "Every line of code that runs in Java must be inside a class. In our example, we named the class Main. A class should always start with an uppercase first letter.", code: `public class Main {\n  public static void main(String[] args) {\n    System.out.println("Hello World");\n  }\n}`, language: "java" },
      { heading: "The main Method", body: "The main() method is required and you will see it in every Java program: public static void main(String[] args). Any code inside the main() method will be executed. The main() method can be read as: public: The method is accessible for all classes, static: The method can be run without creating an instance of the class, void: The method does not return a value, main: The name of the method, String[] args: Parameters of the method." },
      { heading: "System.out.println()", body: "Inside the main() method, we can use the println() method to print a line of text to the screen.", code: `public static void main(String[] args) {\n  System.out.println("Hello World");\n  System.out.println("I am learning Java");\n  System.out.println("It is awesome!");\n}`, language: "java" },
    ],
  },

  "java/oop": {
    title: "Java OOP",
    intro: "OOP stands for Object-Oriented Programming. Procedural programming is about writing procedures or methods that perform operations on the data, while object-oriented programming is about creating objects that contain both data and methods.",
    sections: [
      { heading: "Object-Oriented Programming", body: "Object-oriented programming has several advantages over procedural programming:", list: ["OOP is faster and easier to execute", "OOP provides a clear structure for the programs", "OOP helps to keep the Java code DRY 'Don't Repeat Yourself', and makes the code easier to maintain, modify and debug", "OOP makes it possible to create full reusable applications with less code and shorter development time"] },
      { heading: "Java Classes and Objects", body: "Everything in Java is associated with classes and objects, along with its attributes and methods. For example: in real life, a car is an object. The car has attributes, such as weight and color, and methods, such as drive and brake.", code: `public class Main {\n  int x = 5;\n\n  public static void main(String[] args) {\n    Main myObj = new Main();\n    System.out.println(myObj.x);\n  }\n}`, language: "java" },
      { heading: "Java Inheritance", body: "In Java, it is possible to inherit attributes and methods from one class to another. We group the 'inheritance concept' into two categories: subclass (child) - the class that inherits from another class. superclass (parent) - the class being inherited from.", code: `class Vehicle {\n  protected String brand = "Ford";\n  public void honk() {\n    System.out.println("Tuut, tuut!");\n  }\n}\n\nclass Car extends Vehicle {\n  private String modelName = "Mustang";\n  public static void main(String[] args) {\n    Car myCar = new Car();\n    myCar.honk();\n    System.out.println(myCar.brand + " " + myCar.modelName);\n  }\n}`, language: "java" },
      { heading: "Java Polymorphism", body: "Polymorphism means 'many forms', and it occurs when we have many classes that are related to each other by inheritance.", code: `class Animal {\n  public void animalSound() {\n    System.out.println("The animal makes a sound");\n  }\n}\n\nclass Pig extends Animal {\n  public void animalSound() {\n    System.out.println("The pig says: wee wee");\n  }\n}\n\nclass Dog extends Animal {\n  public void animalSound() {\n    System.out.println("The dog says: bow wow");\n  }\n}`, language: "java" },
    ],
  },
};

// ─── PHP CONTENT ─────────────────────────────────────────────────────────────

export const phpContent: Record<string, TopicContent> = {
  "php/home": {
    title: "PHP Tutorial",
    intro: "PHP is a server scripting language, and a powerful tool for making dynamic and interactive Web pages.",
    sections: [
      { heading: "What is PHP?", body: "PHP is an acronym for 'PHP: Hypertext Preprocessor'. PHP is a widely-used, open source scripting language. PHP scripts are executed on the server. PHP is free to download and use.", list: ["PHP files can contain text, HTML, CSS, JavaScript, and PHP code", "PHP code is executed on the server, and the result is returned to the browser as plain HTML", "PHP files have extension '.php'"] },
      { heading: "What Can PHP Do?", body: "", list: ["PHP can generate dynamic page content", "PHP can create, open, read, write, delete, and close files on the server", "PHP can collect form data", "PHP can send and receive cookies", "PHP can add, delete, modify data in your database", "PHP can be used to control user-access", "PHP can encrypt data"] },
      { heading: "PHP Example", body: "", code: `<!DOCTYPE html>\n<html>\n<body>\n\n<?php\necho "My first PHP script!";\n?>\n\n</body>\n</html>`, language: "php" },
    ],
  },

  "php/syntax": {
    title: "PHP Syntax",
    intro: "A PHP script is executed on the server, and the plain HTML result is sent back to the browser.",
    sections: [
      { heading: "Basic PHP Syntax", body: "A PHP script can be placed anywhere in the document. A PHP script starts with <?php and ends with ?>:", code: `<?php\n// PHP code goes here\n?>`, language: "php" },
      { heading: "PHP Variables", body: "In PHP, a variable starts with the $ sign, followed by the name of the variable:", code: `<?php\n$txt = "Hello World!";\n$x = 5;\n$y = 10.5;\n\necho $txt;\necho "<br>";\necho $x;\necho "<br>";\necho $y;\n?>`, language: "php" },
      { heading: "PHP Comments", body: "A comment in PHP code is a line that is not executed as a part of the program.", code: `<?php\n// This is a single-line comment\n\n# This is also a single-line comment\n\n/* This is a\nmulti-line comment */\n\necho "Hello World!";\n?>`, language: "php" },
    ],
  },

  "php/oop": {
    title: "PHP OOP - What is OOP?",
    intro: "OOP stands for Object-Oriented Programming. Procedural programming is about writing procedures or functions that perform operations on the data, while object-oriented programming is about creating objects that contain both data and functions.",
    sections: [
      { heading: "PHP - What is OOP?", body: "Object-oriented programming has several advantages over procedural programming:", list: ["OOP is faster and easier to execute", "OOP provides a clear structure for the programs", "OOP helps to keep the PHP code DRY 'Don't Repeat Yourself', and makes the code easier to maintain, modify and debug", "OOP makes it possible to create full reusable applications with less code and shorter development time"] },
      { heading: "PHP Classes and Objects", body: "A class is a template for objects, and an object is an instance of a class. When the individual objects are created, they inherit all the properties and behaviors from the class, but each object will have different values for the properties.", code: `<?php\nclass Fruit {\n  // Properties\n  public $name;\n  public $color;\n\n  // Methods\n  function set_name($name) {\n    $this->name = $name;\n  }\n  function get_name() {\n    return $this->name;\n  }\n}\n\n$apple = new Fruit();\n$banana = new Fruit();\n$apple->set_name('Apple');\n$banana->set_name('Banana');\n\necho $apple->get_name();\necho "<br>";\necho $banana->get_name();\n?>`, language: "php" },
    ],
  },
};

// ─── REACT CONTENT ────────────────────────────────────────────────────────────

export const reactContent: Record<string, TopicContent> = {
  "react/home": {
    title: "React Tutorial",
    intro: "React is a JavaScript library for building user interfaces. React is used to build single-page applications.",
    sections: [
      { heading: "What is React?", body: "React, sometimes referred to as a frontend JavaScript framework, is a JavaScript library created by Facebook. React is a tool for building UI components." },
      { heading: "How does React Work?", body: "React creates a VIRTUAL DOM in memory. Instead of manipulating the browser's DOM directly, React creates a virtual DOM in memory, where it does all the necessary manipulating, before making the changes in the browser DOM. React only changes what needs to be changed!" },
      { heading: "React Getting Started", body: "To use React in production, you need npm which is included with Node.js. You also need to set up a React app. Create React App or Vite is the official way to create single-page React applications.", code: `npx create-react-app my-react-app\ncd my-react-app\nnpm start`, language: "bash" },
    ],
  },

  "react/jsx-intro": {
    title: "React JSX",
    intro: "JSX stands for JavaScript XML. JSX allows us to write HTML in React.",
    sections: [
      { heading: "What is JSX?", body: "JSX stands for JavaScript XML. JSX allows us to write HTML elements in JavaScript and place them in the DOM without any createElement() and/or appendChild() methods. JSX converts HTML tags into react elements.", code: `const myElement = <h1>I Love JSX!</h1>;\n\nconst root = ReactDOM.createRoot(document.getElementById('root'));\nroot.render(myElement);`, language: "javascript" },
      { heading: "Expressions in JSX", body: "With JSX you can write expressions inside curly braces { }. The expression can be a React variable, or property, or any other valid JavaScript expression. JSX will execute the expression and return the result:", code: `const myElement = <h1>React is {5 + 5} times better with JSX</h1>;`, language: "javascript" },
      { heading: "Inserting a Large Block of HTML", body: "To write HTML on multiple lines, put the HTML inside parentheses:", code: `const myElement = (\n  <ul>\n    <li>Apples</li>\n    <li>Bananas</li>\n    <li>Cherries</li>\n  </ul>\n);`, language: "javascript" },
      { heading: "One Top Level Element", body: "The HTML code must be wrapped in ONE top level element. So if you like to write two paragraphs, you must put them inside a parent element, like a div element.", code: `const myElement = (\n  <div>\n    <p>I am a paragraph.</p>\n    <p>I am a paragraph too.</p>\n  </div>\n);\n\n// Or use React Fragment:\nconst myElement = (\n  <>\n    <p>I am a paragraph.</p>\n    <p>I am a paragraph too.</p>\n  </>\n);`, language: "javascript" },
    ],
  },

  "react/use-state": {
    title: "React useState Hook",
    intro: "The React useState Hook allows us to track state in a function component.",
    sections: [
      { heading: "useState Hook", body: "The React useState Hook allows us to track state in a function component. State generally refers to data or properties that need to be tracking in an application.", code: `import { useState } from "react";\n\nfunction FavoriteColor() {\n  const [color, setColor] = useState("");\n}`, language: "javascript" },
      { heading: "Initialize useState", body: "We initialize our state by calling useState in our function component. useState accepts an initial state and returns two values: The current state. A function that updates the state.", code: `import { useState } from "react";\n\nfunction FavoriteColor() {\n  const [color, setColor] = useState("red");\n\n  return <h1>My favorite color is {color}!</h1>\n}`, language: "javascript" },
      { heading: "Update State", body: "To update our state, we use our state updater function. We should never directly update state. Ex: color = 'red' is not allowed.", code: `import { useState } from "react";\n\nfunction FavoriteColor() {\n  const [color, setColor] = useState("red");\n\n  return (\n    <>\n      <h1>My favorite color is {color}!</h1>\n      <button\n        type="button"\n        onClick={() => setColor("blue")}\n      >Blue</button>\n    </>\n  )\n}`, language: "javascript" },
    ],
  },

  "react/use-effect": {
    title: "React useEffect Hook",
    intro: "The useEffect Hook allows you to perform side effects in your components. Some examples of side effects are: fetching data, directly updating the DOM, and timers.",
    sections: [
      { heading: "useEffect Hook", body: "useEffect accepts two arguments. The second argument is optional. useEffect(<function>, <dependency>).", code: `import { useState, useEffect } from "react";\n\nfunction Timer() {\n  const [count, setCount] = useState(0);\n\n  useEffect(() => {\n    setTimeout(() => {\n      setCount((count) => count + 1);\n    }, 1000);\n  });\n\n  return <h1>I've rendered {count} times!</h1>;\n}`, language: "javascript" },
      { heading: "Effect Cleanup", body: "Some effects require cleanup to reduce memory leaks. Timeouts, subscriptions, event listeners, and other effects that are no longer needed should be disposed. We do this by including a return function at the end of the useEffect Hook.", code: `useEffect(() => {\n  let timer = setTimeout(() => {\n    setCount((count) => count + 1);\n  }, 1000);\n\n  return () => clearTimeout(timer);\n}, []);`, language: "javascript" },
    ],
  },
};

// ─── C/C++/C# CONTENT ────────────────────────────────────────────────────────

export const cContent: Record<string, TopicContent> = {
  "c/intro": {
    title: "C Introduction",
    intro: "What is C? C is a general-purpose programming language created by Dennis Ritchie at Bell Laboratories in the early 1970s.",
    sections: [
      { heading: "What is C?", body: "C is a general-purpose programming language that was developed at Bell Laboratories in the early 1970s. It's one of the most influential programming languages and has served as the basis for many modern languages.", list: ["C is fast, structured, and portable", "C is the base for C++, Java, Python, and many others", "C is used for operating systems, embedded systems, and system programming"] },
      { heading: "C Hello World", body: "Let's write a simple C program:", code: `#include <stdio.h>\n\nint main() {\n  printf("Hello World!");\n  return 0;\n}`, language: "c" },
    ],
  },

  "c/pointers": {
    title: "C Pointers",
    intro: "A pointer is a variable that stores the memory address of another variable as its value.",
    sections: [
      { heading: "Creating Pointers", body: "You learned from the previous chapter, that we can get the memory address of a variable with the & operator. A pointer is a variable that stores the memory address of another variable as its value. A pointer variable points to a data type (like int) of the same type, and is created with the * operator.", code: `int myAge = 43; // An int variable\nint* ptr = &myAge; // A pointer variable, with the name ptr,\n                   // that stores the address of myAge\n\n// Output the memory address of myAge (with the pointer)\nprintf("%p\\n", ptr); // %p prints the memory address\n\n// Output the value of myAge (using the pointer)\nprintf("%d\\n", *ptr);`, language: "c" },
    ],
  },

  "cpp/home": {
    title: "C++ Tutorial",
    intro: "C++ is a cross-platform language that can be used to create high-performance applications.",
    sections: [
      { heading: "What is C++?", body: "C++ is a cross-platform language that can be used to create high-performance applications. C++ was developed by Bjarne Stroustrup, as an extension to the C language. C++ gives programmers a high level of control over system resources and memory. The language was updated 4 major times in 2011, 2014, 2017, and 2020 to C++11, C++14, C++17, C++20." },
      { heading: "C++ Hello World", body: "", code: `#include <iostream>\nusing namespace std;\n\nint main() {\n  cout << "Hello World!";\n  return 0;\n}`, language: "cpp" },
    ],
  },

  "csharp/home": {
    title: "C# Tutorial",
    intro: "C# (pronounced 'C-Sharp') is a programming language developed by Microsoft that runs on the .NET Framework.",
    sections: [
      { heading: "What is C#?", body: "C# is pronounced 'C-Sharp'. It is an object-oriented programming language created by Microsoft that runs on the .NET Framework. C# is used to develop web apps, desktop apps, mobile apps, games and much more. C# has roots from the C family, and the language is close to other popular languages like C++ and Java.", code: `using System;\n\nnamespace HelloWorld\n{\n  class Program\n  {\n    static void Main(string[] args)\n    {\n      Console.WriteLine("Hello World!");\n    }\n  }\n}`, language: "csharp" },
    ],
  },
};

// ─── HOWTO CONTENT ───────────────────────────────────────────────────────────

export const howtoContent: Record<string, TopicContent> = {
  "howto/home": {
    title: "How To - Code Examples",
    intro: "A collection of 'How To' examples on common tasks in HTML, CSS, and JavaScript.",
    sections: [
      { heading: "How To - Code Examples", body: "This section contains hundreds of code examples for common tasks in web development. From menus and navigation to image galleries and form handling, you'll find practical implementations for all major web UI patterns." },
    ],
  },

  "howto/accordion": {
    title: "How To Create an Accordion",
    intro: "An accordion is used to show (and hide) HTML content.",
    sections: [
      { heading: "Create an Accordion", body: "Step 1) Add HTML:", code: `<button class="accordion">Section 1</button>\n<div class="panel">\n  <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>\n</div>\n\n<button class="accordion">Section 2</button>\n<div class="panel">\n  <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>\n</div>`, language: "html" },
      { heading: "Style the Accordion", body: "Step 2) Add CSS:", code: `.accordion {\n  background-color: #eee;\n  color: #444;\n  cursor: pointer;\n  padding: 18px;\n  width: 100%;\n  border: none;\n  text-align: left;\n  outline: none;\n  font-size: 15px;\n  transition: 0.4s;\n}\n\n.active, .accordion:hover {\n  background-color: #ccc;\n}\n\n.panel {\n  padding: 0 18px;\n  display: none;\n  background-color: white;\n  overflow: hidden;\n}`, language: "css" },
      { heading: "Add JavaScript", body: "Step 3) Add JavaScript:", code: `var acc = document.getElementsByClassName("accordion");\nvar i;\n\nfor (i = 0; i < acc.length; i++) {\n  acc[i].addEventListener("click", function() {\n    this.classList.toggle("active");\n    var panel = this.nextElementSibling;\n    if (panel.style.display === "block") {\n      panel.style.display = "none";\n    } else {\n      panel.style.display = "block";\n    }\n  });\n}`, language: "javascript" },
    ],
  },

  "howto/toggle-switch": {
    title: "How To Create a Toggle Switch",
    intro: "Learn how to create a toggle switch with CSS.",
    sections: [
      { heading: "Toggle Switch", body: "Create a toggle switch (on/off button):", code: `<!-- The switch - the box around the slider -->\n<label class="switch">\n  <input type="checkbox">\n  <span class="slider round"></span>\n</label>`, language: "html" },
      { heading: "CSS for Toggle Switch", code: `.switch {\n  position: relative;\n  display: inline-block;\n  width: 60px;\n  height: 34px;\n}\n\n.switch input {\n  opacity: 0;\n  width: 0;\n  height: 0;\n}\n\n.slider {\n  position: absolute;\n  cursor: pointer;\n  top: 0;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  background-color: #ccc;\n  -webkit-transition: .4s;\n  transition: .4s;\n}\n\n.slider:before {\n  position: absolute;\n  content: "";\n  height: 26px;\n  width: 26px;\n  left: 4px;\n  bottom: 4px;\n  background-color: white;\n  -webkit-transition: .4s;\n  transition: .4s;\n}\n\ninput:checked + .slider {\n  background-color: #2196F3;\n}\n\ninput:checked + .slider:before {\n  -webkit-transform: translateX(26px);\n  -ms-transform: translateX(26px);\n  transform: translateX(26px);\n}\n\n.slider.round {\n  border-radius: 34px;\n}\n\n.slider.round:before {\n  border-radius: 50%;\n}`, language: "css", body: "" },
    ],
  },
};

// ─── JQUERY CONTENT ───────────────────────────────────────────────────────────

export const jqueryContent: Record<string, TopicContent> = {
  "jquery/home": {
    title: "jQuery Tutorial",
    intro: "jQuery is a JavaScript Library. jQuery greatly simplifies JavaScript programming.",
    sections: [
      { heading: "What is jQuery?", body: "jQuery is a lightweight, 'write less, do more', JavaScript library. The purpose of jQuery is to make it much easier to use JavaScript on your website. jQuery takes a lot of common tasks that require many lines of JavaScript code to accomplish, and wraps them into methods that you can call with a single line of code.", list: ["HTML/DOM manipulation", "CSS manipulation", "HTML event methods", "Effects and animations", "AJAX", "Utilities"] },
      { heading: "Adding jQuery to Your Web Pages", body: "There are several ways to start using jQuery on your web site. You can: Download the jQuery library from jQuery.com or include jQuery from a CDN.", code: `<head>\n  <script src="https://ajax.googleapis.com/ajax/libs/jquery/3.7.1/jquery.min.js"></script>\n</head>`, language: "html" },
      { heading: "jQuery Syntax", body: "With jQuery you select (query) HTML elements and perform 'actions' on them. jQuery syntax is tailor-made for selecting HTML elements and performing some action on the element(s). Basic syntax is: $(selector).action()", code: `$(document).ready(function(){\n  // jQuery methods go here...\n  $("p").hide();\n});`, language: "javascript" },
    ],
  },

  "jquery/events": {
    title: "jQuery Events",
    intro: "jQuery is tailor-made to respond to events in an HTML page.",
    sections: [
      { heading: "What are Events?", body: "All the different visitors' actions that a web page can respond to are called events. An event represents the precise moment when something happens. Examples: moving a mouse over an element, selecting a radio button, clicking on an element." },
      { heading: "jQuery Event Methods", body: "jQuery provides simple methods for attaching event handlers to selections. When an event occurs, the provided function is executed. In the terminology of jQuery, this function is called a handler.", code: `$("p").click(function(){\n  // action goes here!!\n});\n\n$("p").dblclick(function(){\n  $(this).hide();\n});\n\n$("input").focus(function(){\n  $(this).css("background-color", "#cccccc");\n});`, language: "javascript" },
      { heading: "The on() Method", body: "The on() method attaches one or more event handlers for the selected elements.", code: `$("p").on("click", function(){\n  $(this).hide();\n});\n\n// Attach multiple event handlers:\n$("p").on({\n  mouseenter: function(){\n    $(this).css("background-color", "lightgray");\n  },\n  mouseleave: function(){\n    $(this).css("background-color", "lightblue");\n  },\n  click: function(){\n    $(this).css("background-color", "yellow");\n  }\n});`, language: "javascript" },
    ],
  },
};

// ─── EXCEL CONTENT ───────────────────────────────────────────────────────────

export const excelContent: Record<string, TopicContent> = {
  "excel/home": {
    title: "Excel Tutorial",
    intro: "Excel is the world's most used spreadsheet program. Excel is a powerful tool to use for mathematical functions.",
    sections: [
      { heading: "What is Excel?", body: "Excel is a spreadsheet program developed by Microsoft. A spreadsheet program is a computer program that can display and process data arranged in rows and columns. Excel is a part of the Microsoft Office suite." },
      { heading: "Excel Features", body: "", list: ["Data Organization", "Data Analysis", "Formulas and Functions", "Charts and Graphs", "Pivot Tables", "Conditional Formatting", "Data Validation", "Macros and VBA"] },
    ],
  },

  "excel/formulas": {
    title: "Excel Formulas",
    intro: "A formula in Excel is used to do mathematical calculations. Formulas always start with the equal sign = typed in the cell, followed by your calculation.",
    sections: [
      { heading: "Excel Formulas", body: "Formulas are the backbone of Excel. Every formula starts with an equal sign (=).", code: `= 1 + 1\n= 2 * 5\n= A1 + A2\n= SUM(A1:A10)`, language: "text" },
      { heading: "Why use Formulas?", body: "Formulas allow calculations to be updated automatically when the referenced cells change. This makes Excel a powerful tool for dynamic data analysis." },
      { heading: "Excel Functions", body: "", table: { headers: ["Function", "Description", "Example"], rows: [["SUM", "Adds all the numbers in a range of cells", "=SUM(A1:A10)"], ["AVERAGE", "Returns the average of the arguments", "=AVERAGE(A1:A10)"], ["COUNT", "Counts the number of cells that contain numbers", "=COUNT(A1:A10)"], ["MAX", "Returns the maximum value in a list of arguments", "=MAX(A1:A10)"], ["MIN", "Returns the minimum value in a list of arguments", "=MIN(A1:A10)"], ["IF", "Performs a logical test and returns different values", "=IF(A1>10, \"Yes\", \"No\")"], ["VLOOKUP", "Looks for a value in a table and returns related value", "=VLOOKUP(A1, B1:D10, 2, FALSE)"]] } },
    ],
  },
};

// ─── XML CONTENT ─────────────────────────────────────────────────────────────

export const xmlContent: Record<string, TopicContent> = {
  "xml/home": {
    title: "XML Tutorial",
    intro: "XML stands for eXtensible Markup Language. XML is a markup language much like HTML. XML was designed to store and transport data.",
    sections: [
      { heading: "What is XML?", body: "XML stands for eXtensible Markup Language. XML is a markup language much like HTML. XML was designed to store and transport data. XML is self-descriptive and is maintained as an open web standard.", list: ["XML stands for eXtensible Markup Language", "XML is a markup language much like HTML", "XML was designed to carry data, not to display data", "XML tags are not predefined. You must define your own tags", "XML is designed to be self-descriptive", "XML is maintained as an open web standard"] },
      { heading: "XML Example", body: "XML documents form a tree structure that starts at 'the root' and branches to 'the leaves'. The following is an example XML document:", code: `<?xml version="1.0" encoding="UTF-8"?>\n<note>\n  <to>Tove</to>\n  <from>Jani</from>\n  <heading>Reminder</heading>\n  <body>Don't forget me this weekend!</body>\n</note>`, language: "xml" },
    ],
  },

  "xml/xpath": {
    title: "XML XPath",
    intro: "XPath is a major element in the XSLT standard. XPath can be used to navigate through elements and attributes in an XML document.",
    sections: [
      { heading: "What is XPath?", body: "XPath is a major element in the XSLT standard. XPath can be used to navigate through elements and attributes in an XML document. XPath is a syntax for defining parts of an XML document. XPath uses path expressions to navigate in XML documents. XPath contains a library of standard functions.", list: ["XPath uses path expressions to select nodes or node-sets in an XML document.", "These path expressions look very much like the path expressions you use with traditional computer file systems.", "XPath contains over 200 built-in functions."] },
      { heading: "XPath Path Expressions", body: "", table: { headers: ["Expression", "Description"], rows: [["nodename", "Selects all nodes with the name 'nodename'"], ["/", "Selects from the root node"], ["//", "Selects nodes in the document from the current node that match the selection no matter where they are"], [".", "Selects the current node"], ["..", "Selects the parent of the current node"], ["@", "Selects attributes"]] } },
    ],
  },
};

// ─── DJANGO CONTENT ───────────────────────────────────────────────────────────

export const djangoContent: Record<string, TopicContent> = {
  "django/home": {
    title: "Django Tutorial",
    intro: "Django is a Python framework that makes it easier to create web sites using Python. Django takes care of user authentication, content administration, site maps, RSS feeds, and many more tasks.",
    sections: [
      { heading: "What is Django?", body: "Django is a Python-based web framework which allows you to quickly create efficient web applications. It is also called batteries included framework because Django provides built-in features for everything including Django Admin Interface, default database - SQLlite3, etc." },
      { heading: "How does Django Work?", body: "Django follows the MVT design pattern (Model View Template).", list: ["Model - The data you want to present, usually data from a database.", "View - A request handler that returns the relevant template and content - based on the request from the user.", "Template - A text file (like an HTML file) containing the layout of the web page, with logic on how to display the data."] },
      { heading: "Django History", body: "Django was invented by Lawrence Journal-World in 2003, to meet the short deadlines in the newspaper and at the same time meeting the demands of experienced web developers. Django was released publicly under a BSD license in July 2005. Django 1.0 was released in September 2008." },
    ],
  },

  "django/models": {
    title: "Django Models",
    intro: "A Django model is a table in your database.",
    sections: [
      { heading: "Django Models", body: "A Django model is a table in your database. A Django model contains fields that represent columns in the database, and the model also contains methods that can be used to get the data or to set the data.", code: `from django.db import models\n\nclass Member(models.Model):\n  firstname = models.CharField(max_length=255)\n  lastname = models.CharField(max_length=255)\n\n  def __str__(self):\n    return self.firstname + ' ' + self.lastname`, language: "python" },
      { heading: "Migrate Model", body: "Now when we have described a Model in the models.py file, we must run a command to actually create the table in the database.", code: `python manage.py makemigrations members\npython manage.py migrate`, language: "bash" },
    ],
  },
};

// ─── NUMPY CONTENT ────────────────────────────────────────────────────────────

export const numpyContent: Record<string, TopicContent> = {
  "numpy/home": {
    title: "NumPy Tutorial",
    intro: "NumPy is a Python library used for working with arrays. It also has functions for working in domain of linear algebra, fourier transform, and matrices.",
    sections: [
      { heading: "What is NumPy?", body: "NumPy is a Python library. NumPy is used for working with arrays. NumPy is short for 'Numerical Python'. NumPy is an open source project and you can use it freely." },
      { heading: "Why Use NumPy?", body: "In Python we have lists that serve the purpose of arrays, but they are slow to process. NumPy aims to provide an array object that is up to 50x faster than traditional Python lists. The array object in NumPy is called ndarray, it provides a lot of supporting functions that make working with ndarray very easy. Arrays are very frequently used in data science, where speed and resources are very important." },
      { heading: "Installation of NumPy", body: "If you have Python and PIP already installed on a system, then installation of NumPy is very easy:", code: `pip install numpy`, language: "bash" },
      { heading: "Import NumPy", body: "Once NumPy is installed, import it in your applications by adding the import keyword:", code: `import numpy as np\n\narr = np.array([1, 2, 3, 4, 5])\nprint(arr)\nprint(type(arr))`, language: "python" },
    ],
  },

  "numpy/creating-arrays": {
    title: "NumPy Creating Arrays",
    intro: "NumPy is used to work with arrays. The array object in NumPy is called ndarray.",
    sections: [
      { heading: "Create a NumPy ndarray Object", body: "NumPy is used to work with arrays. The array object in NumPy is called ndarray. We can create a NumPy ndarray object by using the array() function.", code: `import numpy as np\n\narr = np.array([1, 2, 3, 4, 5])\n\nprint(arr)\nprint(type(arr))`, language: "python" },
      { heading: "Dimensions in Arrays", body: "A dimension in arrays is one level of array depth (nested arrays). nested array: are arrays that have arrays as their elements.", code: `import numpy as np\n\n# 0-D Array\narr = np.array(42)\n\n# 1-D Array\narr1d = np.array([1, 2, 3, 4, 5])\n\n# 2-D Array\narr2d = np.array([[1, 2, 3], [4, 5, 6]])\n\n# 3-D Array\narr3d = np.array([[[1, 2, 3], [4, 5, 6]], [[1, 2, 3], [4, 5, 6]]])`, language: "python" },
    ],
  },
};

// ─── PANDAS CONTENT ───────────────────────────────────────────────────────────

export const pandasContent: Record<string, TopicContent> = {
  "pandas/home": {
    title: "Pandas Tutorial",
    intro: "Pandas is a Python library used for working with data sets. It has functions for analyzing, cleaning, exploring, and manipulating data.",
    sections: [
      { heading: "What is Pandas?", body: "Pandas is a Python library. Pandas is used to analyze data. The name 'Pandas' has a reference to both 'Panel Data', and 'Python Data Analysis'. Pandas was created by Wes McKinney in 2008." },
      { heading: "Why Use Pandas?", body: "Pandas allows us to analyze big data and make conclusions based on statistical theories. Pandas can clean messy data sets, and make them readable and relevant. Relevant data is very important in data science." },
      { heading: "Installation of Pandas", body: "", code: `pip install pandas`, language: "bash" },
      { heading: "Pandas DataFrames", body: "A Pandas DataFrame is a 2 dimensional data structure, like a 2 dimensional array, or a table with rows and columns.", code: `import pandas as pd\n\ndata = {\n  "calories": [420, 380, 390],\n  "duration": [50, 40, 45]\n}\n\ndf = pd.DataFrame(data)\n\nprint(df)`, language: "python" },
    ],
  },

  "pandas/dataframes": {
    title: "Pandas DataFrames",
    intro: "A Pandas DataFrame is a 2 dimensional data structure, like a 2 dimensional array, or a table with rows and columns.",
    sections: [
      { heading: "What is a DataFrame?", body: "A Pandas DataFrame is a 2 dimensional data structure, like a 2 dimensional array, or a table with rows and columns. A DataFrame can contain many different data types.", code: `import pandas as pd\n\ndata = {\n  "calories": [420, 380, 390],\n  "duration": [50, 40, 45]\n}\n\ndf = pd.DataFrame(data)\n\nprint(df)`, language: "python" },
      { heading: "Locate Row", body: "As you can see from the result above, the DataFrame is like a table with rows and columns. Pandas use the loc attribute to return one or more specified row(s).", code: `print(df.loc[0])  # Return row 0\nprint(df.loc[[0, 1]])  # Return rows 0 and 1`, language: "python" },
    ],
  },
};

// ─── NO.CSS CONTENT ──────────────────────────────────────────────────────────

export const noCssContent: Record<string, TopicContent> = {
  "nocss/home": {
    title: "NO.CSS Tutorial",
    intro: "NO.CSS is a lightweight responsive styling toolkit for composing clean layouts and reusable interface patterns.",
    sections: [
      { heading: "What is NO.CSS?", body: "NO.CSS is a responsive CSS toolkit for composing reusable layout and interface styles. Its utility classes provide a concise starting point while leaving the underlying HTML and CSS concepts visible." },
      { heading: "Responsive Framework Layout", body: "A CSS framework can provide reusable layout utilities. Learn the underlying HTML and responsive layout behavior so the page remains understandable without framework-specific classes.", code: `<!DOCTYPE html>\n<html>\n<head>\n  <meta name="viewport" content="width=device-width, initial-scale=1">\n  <link rel="stylesheet" href="framework.css">\n</head>\n<body>\n  <header class="container accent">\n    <h1>Responsive Layout Demo</h1>\n    <p>Resize this page to explore the layout.</p>\n  </header>\n\n  <main class="row">\n    <section class="column"><h2>North</h2><p>First region.</p></section>\n    <section class="column"><h2>West</h2><p>Second region.</p></section>\n    <section class="column"><h2>East</h2><p>Third region.</p></section>\n  </main>\n</body>\n</html>`, language: "html" },
    ],
  },
};

// ─── MYSQL CONTENT ─────────────────────────────────────────────────────────

export const mysqlContent: Record<string, TopicContent> = {
  "mysql/home": {
    title: "MySQL Tutorial",
    intro: "MySQL is a widely used relational database management system (RDBMS). MySQL is free and open-source. MySQL is ideal for both small and large applications.",
    sections: [
      { heading: "What is MySQL?", body: "MySQL is a relational database management system. MySQL is open-source. MySQL is free. MySQL is ideal for both small and large applications. MySQL is very fast, reliable, scalable, and easy to use. MySQL is cross-platform. MySQL is compliant with the ANSI SQL standard." },
      { heading: "Connecting to MySQL", body: "To connect to MySQL from Python:", code: `import mysql.connector\n\nmydb = mysql.connector.connect(\n  host="localhost",\n  user="yourusername",\n  password="yourpassword"\n)\n\nprint(mydb)`, language: "python" },
    ],
  },

  "mysql/select": {
    title: "MySQL SELECT Statement",
    intro: "The SELECT statement is used to select data from a database.",
    sections: [
      { heading: "Select From a Table", body: "To select from a table in MySQL, use the 'SELECT' statement:", code: `import mysql.connector\n\nmydb = mysql.connector.connect(\n  host="localhost",\n  user="yourusername",\n  password="yourpassword",\n  database="mydatabase"\n)\n\nmycursor = mydb.cursor()\n\nmycursor.execute("SELECT * FROM customers")\n\nmyresult = mycursor.fetchall()\n\nfor x in myresult:\n  print(x)`, language: "python" },
    ],
  },
};

// Combine all content
export const allContent: Record<string, TopicContent> = {
  ...htmlContent,
  ...cssContent,
  ...jsContent,
  ...sqlContent,
  ...pythonContent,
  ...javaContent,
  ...phpContent,
  ...reactContent,
  ...cContent,
  ...howtoContent,
  ...jqueryContent,
  ...excelContent,
  ...xmlContent,
  ...djangoContent,
  ...numpyContent,
  ...pandasContent,
  ...noCssContent,
  ...mysqlContent,
};
