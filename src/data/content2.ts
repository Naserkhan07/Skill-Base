import { TopicContent } from "./content";

export const additionalHtmlContent: Record<string, TopicContent> = {
  "html/images": {
    title: "HTML Images",
    intro: "Images can improve the design and the appearance of a web page.",
    sections: [
      { heading: "HTML Images Syntax", body: "The HTML <img> tag is used to embed an image in a web page. Images are not technically inserted into a web page; images are linked to web pages. The <img> tag creates a holding space for the referenced image. The <img> tag is empty, it contains attributes only, and does not have a closing tag.", code: `<img src="pic_trulli.jpg" alt="Italian Trulli">`, language: "html" },
      { heading: "The src Attribute", body: "The required src attribute specifies the path (URL) to the image. Note: When a web page loads, it is the browser, at that moment, that gets the image from a web server and inserts it into the page. Therefore, make sure that the image actually stays in the same spot in relation to the web page, otherwise your visitors will get a broken link icon.", code: `<img src="img_chania.jpg" alt="Flowers in Chania">`, language: "html" },
      { heading: "The alt Attribute", body: "The required alt attribute provides an alternate text for an image, if the user for some reason cannot view it (because of slow connection, an error in the src attribute, or if the user uses a screen reader).", code: `<img src="img_chania.jpg" alt="Flowers in Chania">`, language: "html" },
      { heading: "Image Size - Width and Height", body: "You can use the style attribute to specify the width and height of an image.", code: `<img src="img_girl.jpg" alt="Girl in a jacket" style="width:500px;height:600px;">\n\n<!-- Or use width/height attributes: -->\n<img src="img_girl.jpg" alt="Girl in a jacket" width="500" height="600">`, language: "html" },
      { heading: "Images in Another Folder", body: "If you have your images in a sub-folder, you must include the folder name in the src attribute:", code: `<img src="/images/html5.gif" alt="HTML5 Icon" style="width:128px;height:128px;">`, language: "html" },
      { heading: "Image as a Link", body: "To use an image as a link, put the <img> tag inside the <a> tag:", code: `<a href="default.asp">\n  <img src="smiley.gif" alt="HTML tutorial" style="width:42px;height:42px;">\n</a>`, language: "html" },
      { heading: "Image Floating", body: "Use the CSS float property to let the image float to the right or to the left of a text:", code: `<p><img src="smiley.gif" alt="Smiley face" style="float:right;width:42px;height:42px;">\nThe image will float to the right of the text.</p>`, language: "html" },
      { heading: "Common Image Formats", body: "", table: { headers: ["Abbreviation", "File Format", "File Extension"], rows: [["APNG", "Animated Portable Network Graphics", ".apng"], ["GIF", "Graphics Interchange Format", ".gif"], ["ICO", "Microsoft Icon", ".ico, .cur"], ["JPEG", "Joint Photographic Expert Group image", ".jpg, .jpeg, .jfif, .pjpeg, .pjp"], ["PNG", "Portable Network Graphics", ".png"], ["SVG", "Scalable Vector Graphics", ".svg"], ["WebP", "Web Picture format", ".webp"]] } },
    ],
  },

  "html/lists": {
    title: "HTML Lists",
    intro: "HTML lists allow web developers to group a set of related items in lists.",
    sections: [
      { heading: "Unordered HTML List", body: "An unordered list starts with the <ul> tag. Each list item starts with the <li> tag. The list items will be marked with bullets (small black circles) by default:", code: `<ul>\n  <li>Coffee</li>\n  <li>Tea</li>\n  <li>Milk</li>\n</ul>`, language: "html" },
      { heading: "Ordered HTML List", body: "An ordered list starts with the <ol> tag. Each list item starts with the <li> tag. The list items will be marked with numbers by default:", code: `<ol>\n  <li>Coffee</li>\n  <li>Tea</li>\n  <li>Milk</li>\n</ol>`, language: "html" },
      { heading: "HTML Description Lists", body: "HTML also supports description lists. A description list is a list of terms, with a description of each term. The <dl> tag defines the description list, the <dt> tag defines the term (name), and the <dd> tag describes each term:", code: `<dl>\n  <dt>Coffee</dt>\n  <dd>- black hot drink</dd>\n  <dt>Milk</dt>\n  <dd>- white cold drink</dd>\n</dl>`, language: "html" },
      { heading: "Nested HTML Lists", body: "Lists can be nested (lists inside lists):", code: `<ul>\n  <li>Coffee</li>\n  <li>Tea\n    <ul>\n      <li>Black tea</li>\n      <li>Green tea</li>\n    </ul>\n  </li>\n  <li>Milk</li>\n</ul>`, language: "html" },
      { heading: "Control List Counting", body: "By default, an ordered list will start counting from 1. If you want to start counting from a specified number, you can use the start attribute:", code: `<ol start="50">\n  <li>Coffee</li>\n  <li>Tea</li>\n  <li>Milk</li>\n</ol>`, language: "html" },
      { heading: "HTML List Tags", body: "", table: { headers: ["Tag", "Description"], rows: [["<ul>", "Defines an unordered list"], ["<ol>", "Defines an ordered list"], ["<li>", "Defines a list item"], ["<dl>", "Defines a description list"], ["<dt>", "Defines a term in a description list"], ["<dd>", "Describes the term in a description list"]] } },
    ],
  },

  "html/layout": {
    title: "HTML Layout",
    intro: "Websites often display content in multiple columns (like a magazine or a newspaper). HTML has several semantic elements that define the different parts of a web page.",
    sections: [
      { heading: "HTML Layout Elements", body: "HTML has several semantic elements that define the different parts of a web page:", list: ["<header> - Defines a header for a document or a section", "<nav> - Defines a set of navigation links", "<section> - Defines a section in a document", "<article> - Defines an independent, self-contained content", "<aside> - Defines content aside from the content (like a sidebar)", "<footer> - Defines a footer for a document or a section", "<details> - Defines additional details that the user can open and close on demand", "<summary> - Defines a heading for the <details> element"] },
      { heading: "HTML Layout Techniques", body: "There are several approaches to multicolumn layouts, each with trade-offs:", list: ["CSS frameworks provide reusable utility classes", "Flexbox works well for one-dimensional alignment", "CSS Grid handles rows and columns together", "Float remains useful for text wrapping but is rarely the best page-layout tool"] },
      { heading: "CSS Framework Layout", body: "A framework can speed up common layouts, but semantic markup and responsive behavior should remain clear.", code: `<!DOCTYPE html>\n<html>\n<head>\n  <meta name="viewport" content="width=device-width, initial-scale=1">\n  <link rel="stylesheet" href="framework.css">\n</head>\n<body>\n  <header class="container accent">\n    <h1>Responsive Layout Demo</h1>\n  </header>\n  <main class="row">\n    <section class="column"><h2>North</h2></section>\n    <section class="column"><h2>West</h2></section>\n    <section class="column"><h2>East</h2></section>\n  </main>\n</body>\n</html>`, language: "html" },
    ],
  },

  "html/responsive": {
    title: "HTML Responsive Web Design",
    intro: "Responsive web design is about creating web pages that look good on all devices! A responsive web design will automatically adjust for different screen sizes and viewports.",
    sections: [
      { heading: "What is Responsive Web Design?", body: "Responsive Web Design is about using HTML and CSS to automatically resize, hide, shrink, or enlarge, a website, to make it look good on all devices (desktops, tablets, and phones)." },
      { heading: "Setting The Viewport", body: "To create a responsive website, add the following <meta> tag to all your web pages:", code: `<meta name="viewport" content="width=device-width, initial-scale=1.0">`, language: "html", note: "This will set the viewport of your page, which will give the browser instructions on how to control the page's dimensions and scaling." },
      { heading: "Responsive Images", body: "Responsive images are images that scale nicely to fit any browser size. Using the CSS width Property: If the CSS width property is set to 100%, the image will be responsive and scale up and down.", code: `<img src="img_girl.jpg" style="width:100%;">`, language: "html" },
      { heading: "Responsive Text Size", body: "The text size can be set with a 'vw' unit, which means the 'viewport width'. That way the text size will follow the size of the browser window.", code: `<h1 style="font-size:10vw">Hello World</h1>`, language: "html" },
      { heading: "Media Queries", body: "In addition to resize text and images, it is also common to use media queries in responsive web pages. With media queries you can define completely different styles for different browser sizes.", code: `/* Use a media query to add a breakpoint at 800px: */\n@media screen and (max-width: 800px) {\n  .left, .main, .right {\n    width: 100%; /* The width is 100%, when the viewport is 800px or smaller */\n  }\n}`, language: "css" },
    ],
  },

  "html/entities": {
    title: "HTML Entities",
    intro: "Some characters are reserved in HTML. If you use the less than (<) or greater than (>) signs in your text, the browser might mix them with tags.",
    sections: [
      { heading: "HTML Entities", body: "Some characters are reserved in HTML. If you use the less than (<) or greater than (>) signs in your text, the browser might mix them with tags. Character entities are used to display reserved characters in HTML. A character entity looks like this: &entity_name; OR &#entity_number;", code: `&lt; displays as <\n&gt; displays as >\n&amp; displays as &\n&quot; displays as "\n&apos; displays as '`, language: "html" },
      { heading: "HTML Entity Names", body: "", table: { headers: ["Character", "Description", "Entity Name", "Entity Number"], rows: [["(non-breaking space)", "non-breaking space", "&nbsp;", "&#160;"], ["<", "less than", "&lt;", "&#60;"], [">", "greater than", "&gt;", "&#62;"], ["&", "ampersand", "&amp;", "&#38;"], ["\"", "double quotation mark", "&quot;", "&#34;"], ["'", "single quotation mark", "&apos;", "&#39;"], ["¢", "cent", "&cent;", "&#162;"], ["£", "pound", "&pound;", "&#163;"], ["¥", "yen", "&yen;", "&#165;"], ["€", "euro", "&euro;", "&#8364;"], ["©", "copyright", "&copy;", "&#169;"], ["®", "registered trademark", "&reg;", "&#174;"]] } },
    ],
  },

  "html/iframes": {
    title: "HTML Iframes",
    intro: "An HTML iframe is used to display a web page within a web page.",
    sections: [
      { heading: "HTML Iframe Syntax", body: "The HTML <iframe> tag specifies an inline frame. An inline frame is used to embed another document within the current HTML document.", code: `<iframe src="url" title="description"></iframe>`, language: "html", note: "Always include a title attribute for the <iframe>. This is used by screen readers to read out what the content of the iframe is." },
      { heading: "Iframe - Set Height and Width", body: "Use the height and width attributes to specify the size of the iframe. The height and width are specified in pixels by default:", code: `<iframe src="demo_iframe.htm" height="200" width="300" title="Iframe Example"></iframe>`, language: "html" },
      { heading: "Iframe - Remove the Border", body: "By default, an iframe has a border around it. To remove the border, add the style attribute and use the CSS border property:", code: `<iframe src="demo_iframe.htm" style="border:none;" title="Iframe Example"></iframe>`, language: "html" },
      { heading: "Iframe - Target for a Link", body: "An iframe can be used as the target frame for a link. The target attribute of the link must refer to the name attribute of the iframe:", code: `<iframe src="demo_iframe.htm" name="iframe_a" title="Iframe Example"></iframe>\n\n<p><a href="https://www.example.com" target="iframe_a">Open the example page</a></p>`, language: "html" },
    ],
  },

  "html/javascript": {
    title: "HTML JavaScript",
    intro: "JavaScript makes HTML pages more dynamic and interactive.",
    sections: [
      { heading: "The HTML <script> Tag", body: "The HTML <script> tag is used to define a client-side script (JavaScript). The <script> element either contains script statements, or it points to an external script file through the src attribute.", code: `<script>\ndocument.getElementById("demo").innerHTML = "Hello JavaScript!";\n</script>`, language: "html" },
      { heading: "A Taste of JavaScript", body: "Here are some examples of what JavaScript can do:", code: `// JavaScript can change HTML content\ndocument.getElementById("demo").innerHTML = "Hello JavaScript!";\n\n// JavaScript can change HTML attribute values\ndocument.getElementById("myImage").src = "bulbon.gif";\n\n// JavaScript can change HTML styles (CSS)\ndocument.getElementById("demo").style.fontSize = "35px";\n\n// JavaScript can hide HTML elements\ndocument.getElementById("demo").style.display = "none";\n\n// JavaScript can show HTML elements\ndocument.getElementById("demo").style.display = "block";`, language: "javascript" },
      { heading: "The HTML <noscript> Tag", body: "The HTML <noscript> tag defines an alternate content to be displayed to users that have disabled scripts in their browser or have a browser that doesn't support scripts:", code: `<script>\ndocument.getElementById("demo").innerHTML = "Hello JavaScript!";\n</script>\n<noscript>Sorry, your browser does not support JavaScript!</noscript>`, language: "html" },
    ],
  },
};

export const additionalCssContent: Record<string, TopicContent> = {
  "css/colors": {
    title: "CSS Colors",
    intro: "Colors are specified using predefined color names, or RGB, HEX, HSL, RGBA, HSLA values.",
    sections: [
      { heading: "CSS Color Names", body: "In CSS, a color can be specified by using a predefined color name. CSS/HTML support 140 standard color names.", code: `div { background-color: Tomato; }\np { color: DodgerBlue; }\nh1 { color: MediumSeaGreen; }`, language: "css" },
      { heading: "CSS RGB Colors", body: "An RGB color value represents RED, GREEN, and BLUE light sources. In CSS, a color can be specified as an RGB value, using this formula: rgb(red, green, blue). Each parameter (red, green, and blue) defines the intensity of the color between 0 and 255.", code: `p { color: rgb(255, 99, 71); }   /* Tomato */\np { color: rgb(0, 128, 0); }      /* Green */\np { color: rgb(0, 0, 255); }      /* Blue */`, language: "css" },
      { heading: "CSS HEX Colors", body: "In CSS, a color can be specified using a hexadecimal value in the form: #rrggbb. Where rr (red), gg (green) and bb (blue) are hexadecimal values between 00 and ff (same as decimal 0-255).", code: `p { color: #ff6347; }  /* Tomato */\np { color: #008000; }  /* Green */\np { color: #0000ff; }  /* Blue */`, language: "css" },
      { heading: "CSS HSL Colors", body: "In CSS, a color can be specified using hue, saturation, and lightness (HSL) in the form: hsl(hue, saturation, lightness).", code: `p { color: hsl(9, 100%, 64%); }   /* Tomato */\np { color: hsl(120, 100%, 25%); } /* Green */\np { color: hsl(240, 100%, 50%); } /* Blue */`, language: "css" },
      { heading: "CSS RGBA Colors", body: "RGBA color values are an extension of RGB color values with an alpha channel - which specifies the opacity for a color. An RGBA color value is specified with: rgba(red, green, blue, alpha). The alpha parameter is a number between 0.0 (fully transparent) and 1.0 (not transparent at all):", code: `p { color: rgba(255, 99, 71, 0); }    /* Fully transparent */\np { color: rgba(255, 99, 71, 0.5); }  /* Half transparent */\np { color: rgba(255, 99, 71, 1); }    /* Fully opaque */`, language: "css" },
    ],
  },

  "css/backgrounds": {
    title: "CSS Backgrounds",
    intro: "The CSS background properties are used to add background effects for elements.",
    sections: [
      { heading: "CSS background-color", body: "The background-color property specifies the background color of an element.", code: `body {\n  background-color: lightblue;\n}\n\nh1 {\n  background-color: green;\n}\n\ndiv {\n  background-color: orange;\n}`, language: "css" },
      { heading: "CSS background-image", body: "The background-image property specifies an image to use as the background of an element. By default, the image is repeated so it covers the entire element.", code: `body {\n  background-image: url("paper.gif");\n}`, language: "css" },
      { heading: "CSS background-repeat", body: "By default, the background-image property repeats an image both horizontally and vertically. Some images should be repeated only horizontally or vertically.", code: `body {\n  background-image: url("gradient_bg.png");\n  background-repeat: repeat-x; /* repeat only horizontally */\n}\n\nbody {\n  background-image: url("img_tree.png");\n  background-repeat: no-repeat; /* no repeat */\n}`, language: "css" },
      { heading: "CSS background-position", body: "The background-position property is used to specify the position of the background image:", code: `body {\n  background-image: url("img_tree.png");\n  background-repeat: no-repeat;\n  background-position: right top;\n}`, language: "css" },
      { heading: "CSS background-attachment", body: "The background-attachment property specifies whether the background image should scroll or be fixed (will not scroll with the rest of the page):", code: `body {\n  background-image: url("img_tree.png");\n  background-repeat: no-repeat;\n  background-position: right top;\n  background-attachment: fixed; /* fixed or scroll */\n}`, language: "css" },
      { heading: "CSS background - Shorthand property", body: "To shorten the code, it is also possible to specify all the background properties in one single property. This is called a shorthand property.", code: `body {\n  background: #ffffff url("img_tree.png") no-repeat right top;\n}`, language: "css" },
    ],
  },

  "css/transitions": {
    title: "CSS Transitions",
    intro: "CSS transitions allows you to change property values smoothly, over a given duration.",
    sections: [
      { heading: "How to Use CSS Transitions?", body: "To create a transition effect, you must specify two things: the CSS property you want to add an effect to, and the duration of the effect.", code: `div {\n  width: 100px;\n  height: 100px;\n  background: red;\n  transition: width 2s;\n}\n\ndiv:hover {\n  width: 300px;\n}`, language: "css" },
      { heading: "Change Several Property Values", body: "The following example adds a transition effect for both the width and height property, with a duration of 2 seconds for the width and 4 seconds for the height:", code: `div {\n  transition: width 2s, height 4s;\n}`, language: "css" },
      { heading: "Specify the Speed Curve of the Transition", body: "The transition-timing-function property specifies the speed curve of the transition effect.", table: { headers: ["Value", "Description"], rows: [["ease", "Default. Specifies a transition effect with a slow start, then fast, then end slowly"], ["linear", "Specifies a transition effect with the same speed from start to end"], ["ease-in", "Specifies a transition effect with a slow start"], ["ease-out", "Specifies a transition effect with a slow end"], ["ease-in-out", "Specifies a transition effect with a slow start and end"], ["cubic-bezier(n,n,n,n)", "Lets you define your own values in a cubic-bezier function"]] } },
      { heading: "Delay the Transition Effect", body: "The transition-delay property specifies a delay (in seconds) for the transition effect.", code: `div {\n  transition-delay: 1s;\n}`, language: "css" },
      { heading: "Transition + Transformation", body: "The following example adds a transition effect to the transformation:", code: `div {\n  width: 100px;\n  height: 100px;\n  background: red;\n  transition: width 2s, height 2s, transform 2s;\n}\n\ndiv:hover {\n  width: 300px;\n  height: 300px;\n  transform: rotate(180deg);\n}`, language: "css" },
    ],
  },

  "css/variables": {
    title: "CSS Variables - The var() Function",
    intro: "The var() function is used to insert the value of a CSS variable.",
    sections: [
      { heading: "CSS Variables", body: "Variables in CSS should be declared inside a CSS selector that defines its scope. For a global scope you can use either the :root or the body selector.", code: `:root {\n  --blue: #1e90ff;\n  --white: #ffffff;\n}\n\nbody {\n  background-color: var(--blue);\n}\n\nh2 { border-bottom: 2px solid var(--blue); }\n\n.container {\n  color: var(--white);\n  background-color: var(--blue);\n  padding: 15px;\n}`, language: "css" },
      { heading: "Advantages of using var()", body: "", list: ["Makes the code easier to read (more understandable)", "Makes it much easier to change the color values", "Helps avoid repetition", "Reduces the number of mistakes", "Useful when you want to use a value in many places"] },
      { heading: "CSS Variables in Media Queries", body: "CSS variables are also useful in media queries. You can change the variable value in a media query:", code: `:root {\n  --fontsize: 16px;\n}\n\n@media screen and (min-width: 450px) {\n  :root {\n    --fontsize: 20px;\n  }\n}\n\nbody {\n  font-size: var(--fontsize);\n}`, language: "css" },
    ],
  },

  "css/position": {
    title: "CSS Position",
    intro: "The position property specifies the type of positioning method used for an element (static, relative, fixed, absolute or sticky).",
    sections: [
      { heading: "The position Property", body: "The position property specifies the type of positioning method used for an element. Elements are then positioned using the top, bottom, left, and right properties. However, these properties will not work unless the position property is set first. They also work differently depending on the position value.", table: { headers: ["Value", "Description"], rows: [["static", "Default value. Elements render in order, as they appear in the document flow"], ["relative", "The element is positioned relative to its normal position"], ["fixed", "The element is positioned relative to the viewport"], ["absolute", "The element is positioned relative to its nearest positioned ancestor"], ["sticky", "The element is positioned based on the user's scroll position"]] } },
      { heading: "position: static;", body: "HTML elements are positioned static by default. Static positioned elements are not affected by the top, bottom, left, and right properties.", code: `div.static {\n  position: static;\n  border: 3px solid #73AD21;\n}`, language: "css" },
      { heading: "position: relative;", body: "An element with position: relative; is positioned relative to its normal position. Setting the top, right, bottom, and left properties of a relatively-positioned element will cause it to be adjusted away from its normal position.", code: `div.relative {\n  position: relative;\n  left: 30px;\n  border: 3px solid #73AD21;\n}`, language: "css" },
      { heading: "position: fixed;", body: "An element with position: fixed; is positioned relative to the viewport, which means it always stays in the same place even if the page is scrolled. The top, right, bottom, and left properties are used to position the element.", code: `div.fixed {\n  position: fixed;\n  bottom: 0;\n  right: 0;\n  width: 300px;\n  border: 3px solid #73AD21;\n}`, language: "css" },
      { heading: "position: absolute;", body: "An element with position: absolute; is positioned relative to the nearest positioned ancestor (instead of positioned relative to the viewport, like fixed). However; if an absolute positioned element has no positioned ancestors, it uses the document body, and moves along with page scrolling.", code: `div.relative {\n  position: relative;\n  width: 400px;\n  height: 200px;\n  border: 3px solid #73AD21;\n}\n\ndiv.absolute {\n  position: absolute;\n  top: 80px;\n  right: 0;\n  width: 200px;\n  height: 100px;\n  border: 3px solid #73AD21;\n}`, language: "css" },
      { heading: "position: sticky;", body: "An element with position: sticky; is positioned based on the user's scroll position.", code: `div.sticky {\n  position: sticky;\n  top: 0;\n  background-color: green;\n  border: 2px solid #4CAF50;\n}`, language: "css" },
    ],
  },

  "css/media-queries": {
    title: "CSS Media Queries",
    intro: "CSS2 introduced Media Types and CSS3 introduced Media Queries. Media queries look at the capability of the device.",
    sections: [
      { heading: "CSS Media Queries", body: "Media queries can be used to check many things, such as: width and height of the viewport, width and height of the device, orientation (is the tablet/phone in landscape or portrait mode?), resolution.", code: `/* On screens that are 600px or less, set the background color to olive */\n@media screen and (max-width: 600px) {\n  body {\n    background-color: olive;\n  }\n}`, language: "css" },
      { heading: "Breakpoints", body: "Media queries are commonly used for responsive design. Here are some common breakpoints:", code: `/* Extra small devices (phones, 600px and down) */\n@media only screen and (max-width: 600px) {...}\n\n/* Small devices (portrait tablets and large phones, 600px and up) */\n@media only screen and (min-width: 600px) {...}\n\n/* Medium devices (landscape tablets, 768px and up) */\n@media only screen and (min-width: 768px) {...}\n\n/* Large devices (laptops/desktops, 992px and up) */\n@media only screen and (min-width: 992px) {...}\n\n/* Extra large devices (large laptops and desktops, 1200px and up) */\n@media only screen and (min-width: 1200px) {...}`, language: "css" },
      { heading: "Orientation: Portrait / Landscape", body: "Media queries can also be used to change layout of a page depending on the orientation of the browser. You can have a set of CSS properties that will only apply when the browser window is wider than its height, a so called 'Landscape' orientation:", code: `@media only screen and (orientation: landscape) {\n  body {\n    background-color: lightblue;\n  }\n}`, language: "css" },
    ],
  },

  "css/gradients": {
    title: "CSS Gradients",
    intro: "CSS gradients let you display smooth transitions between two or more specified colors.",
    sections: [
      { heading: "CSS Linear Gradients", body: "To create a linear gradient you must define at least two color stops. Color stops are the colors you want to render smooth transitions among. You can also set a starting point and a direction (or an angle) along with the gradient effect.", code: `/* top to bottom (default) */\n#grad { background-image: linear-gradient(red, yellow); }\n\n/* left to right */\n#grad { background-image: linear-gradient(to right, red, yellow); }\n\n/* diagonal */\n#grad { background-image: linear-gradient(to bottom right, red, yellow); }\n\n/* with angle */\n#grad { background-image: linear-gradient(180deg, red, yellow); }`, language: "css" },
      { heading: "Using Multiple Color Stops", body: "", code: `#grad { background-image: linear-gradient(red, yellow, green); }\n#grad { background-image: linear-gradient(to right, red, orange, yellow, green, blue, indigo, violet); }`, language: "css" },
      { heading: "CSS Radial Gradients", body: "A radial gradient is defined by its center. To create a radial gradient you must also define at least two color stops.", code: `#grad {\n  background-image: radial-gradient(red, yellow, green);\n}\n\n/* Evenly spaced */\n#grad {\n  background-image: radial-gradient(red 5%, yellow 15%, green 60%);\n}`, language: "css" },
      { heading: "CSS Conic Gradients", body: "A conic gradient is a gradient with color transitions rotated around a center point.", code: `#grad { background-image: conic-gradient(red, yellow, green); }\n#grad { background-image: conic-gradient(red, orange, yellow, green, blue, purple, red); }`, language: "css" },
    ],
  },
};

export const additionalJsContent: Record<string, TopicContent> = {
  "javascript/strings": {
    title: "JavaScript Strings",
    intro: "Strings are for storing text. Strings are written with quotes.",
    sections: [
      { heading: "JavaScript Strings", body: "A JavaScript string is zero or more characters written inside quotes. You can use single or double quotes:", code: `let text = "John Doe";\nlet text2 = 'John Doe';\n\n// Template literals (backticks)\nlet text3 = \`Hello World!\`;`, language: "javascript" },
      { heading: "String Length", body: "To find the length of a string, use the built-in length property:", code: `let text = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";\nlet length = text.length; // 26`, language: "javascript" },
      { heading: "JavaScript String Methods", body: "", table: { headers: ["Method", "Description"], rows: [["charAt()", "Returns the character at a specified index (position)"], ["charCodeAt()", "Returns the Unicode of the character at a specified index"], ["concat()", "Joins two or more strings, and returns a new joined strings"], ["endsWith()", "Checks whether a string ends with specified string/characters"], ["fromCharCode()", "Converts Unicode values to characters"], ["includes()", "Checks whether a string contains the specified string/characters"], ["indexOf()", "Returns the position of the first found occurrence of a specified value in a string"], ["lastIndexOf()", "Returns the position of the last found occurrence of a specified value in a string"], ["match()", "Searches a string for a match against a regular expression, and returns the matches"], ["repeat()", "Returns a new string with a specified number of copies of an existing string"], ["replace()", "Searches a string for a specified value, or a regular expression, and returns a new string where the specified values are replaced"], ["search()", "Searches a string for a specified value, or regular expression, and returns the position of the match"], ["slice()", "Extracts a part of a string and returns a new string"], ["split()", "Splits a string into an array of substrings"], ["startsWith()", "Checks whether a string begins with specified characters"], ["substring()", "Extracts the characters from a string, between two specified indices"], ["toLowerCase()", "Converts a string to lowercase letters"], ["toUpperCase()", "Converts a string to uppercase letters"], ["trim()", "Removes whitespace from both ends of a string"], ["trimStart()", "Removes whitespace from the beginning of a string"], ["trimEnd()", "Removes whitespace from the end of a string"]] } },
      { heading: "String Templates", body: "Template literals allow embedded expressions and multi-line strings:", code: `let firstName = "John";\nlet lastName = "Doe";\n\nlet text = \`Welcome \${firstName}, \${lastName}!\`;\n\n// Multi-line:\nlet multiLine = \`Hello\nWorld!\`;\n\n// Expressions:\nlet price = 10;\nlet VAT = 0.25;\nlet total = \`Total: \${(price * (1 + VAT)).toFixed(2)}\`;`, language: "javascript" },
    ],
  },

  "javascript/numbers": {
    title: "JavaScript Numbers",
    intro: "JavaScript has only one type of number. Numbers can be written with or without decimals.",
    sections: [
      { heading: "JavaScript Numbers", body: "JavaScript has only one type of number. Numbers can be written with or without decimals:", code: `let x = 3.14;    // A number with decimals\nlet y = 3;       // A number without decimals\n\nlet z = 123e5;   // 12300000\nlet w = 123e-5;  // 0.00123`, language: "javascript" },
      { heading: "Integer Precision", body: "Integers (numbers without a period or exponent notation) are accurate up to 15 digits:", code: `let x = 999999999999999;    // x will be 999999999999999\nlet y = 9999999999999999;   // y will be 10000000000000000`, language: "javascript" },
      { heading: "NaN - Not a Number", body: "NaN is a JavaScript reserved word indicating that a number is not a legal number. Trying to do arithmetic with a non-numeric string will result in NaN:", code: `let x = 100 / "Apple"; // NaN\nconsole.log(isNaN(x)); // true\n\nlet y = 100 / "10"; // 10 (works!)`, language: "javascript" },
      { heading: "Number Methods", body: "", table: { headers: ["Method", "Description"], rows: [["isFinite()", "Checks whether a value is a finite number"], ["isInteger()", "Checks whether a value is an integer"], ["isNaN()", "Checks whether a value is Number.NaN"], ["isSafeInteger()", "Checks whether a value is a safe integer"], ["toExponential(x)", "Converts a number into an exponential notation"], ["toFixed(x)", "Formats a number with x numbers of digits after the decimal point"], ["toLocaleString()", "Converts a number into a string, based on the locale settings"], ["toPrecision(x)", "Formats a number to x length"], ["toString()", "Converts a number to a string"], ["valueOf()", "Returns the primitive value of a number"]] } },
    ],
  },

  "javascript/loops": {
    title: "JavaScript Loops",
    intro: "Loops can execute a block of code a number of times.",
    sections: [
      { heading: "JavaScript Loops", body: "Loops are handy, if you want to run the same code over and over again, each time with a different value. Often this is the case when working with arrays. JavaScript supports different kinds of loops:", list: ["for - loops through a block of code a number of times", "for/in - loops through the properties of an object", "for/of - loops through the values of an iterable object", "while - loops through a block of code while a specified condition is true", "do/while - also loops through a block of code while a specified condition is true"] },
      { heading: "The For Loop", body: "The for statement creates a loop with 3 optional expressions:", code: `for (let i = 0; i < 5; i++) {\n  console.log(i); // 0, 1, 2, 3, 4\n}\n\n// Loop through an array:\nconst cars = ["BMW", "Volvo", "Saab", "Ford"];\nfor (let i = 0; i < cars.length; i++) {\n  console.log(cars[i]);\n}`, language: "javascript" },
      { heading: "The For In Loop", body: "The JavaScript for in statement loops through the properties of an Object:", code: `const person = {fname: "John", lname: "Doe", age: 25};\n\nfor (let key in person) {\n  console.log(key + ": " + person[key]);\n}\n// fname: John\n// lname: Doe\n// age: 25`, language: "javascript" },
      { heading: "The For Of Loop", body: "The JavaScript for of statement loops through the values of an iterable object. It lets you loop over iterable data structures such as Arrays, Strings, Maps, NodeLists, and more:", code: `const cars = ["BMW", "Volvo", "Mini"];\nfor (let car of cars) {\n  console.log(car);\n}\n\n// Loop over a string:\nfor (let char of "Hello") {\n  console.log(char);\n}`, language: "javascript" },
      { heading: "The While Loop", body: "The while loop loops through a block of code as long as a specified condition is true.", code: `let i = 0;\nwhile (i < 10) {\n  console.log(i);\n  i++;\n}`, language: "javascript" },
      { heading: "The Do While Loop", body: "The do while loop is a variant of the while loop. This loop will execute the code block once, before checking if the condition is true, then it will repeat the loop as long as the condition is true.", code: `let i = 0;\ndo {\n  console.log(i);\n  i++;\n}\nwhile (i < 10);`, language: "javascript" },
    ],
  },

  "javascript/if-conditions": {
    title: "JavaScript If...Else Statements",
    intro: "Conditional statements are used to perform different actions based on different conditions.",
    sections: [
      { heading: "Conditional Statements", body: "Very often when you write code, you want to perform different actions for different decisions. You can use conditional statements in your code to do this.", list: ["Use if to specify a block of code to be executed, if a specified condition is true", "Use else to specify a block of code to be executed, if the same condition is false", "Use else if to specify a new condition to test, if the first condition is false", "Use switch to specify many alternative blocks of code to be executed"] },
      { heading: "The if Statement", body: "", code: `if (hour < 18) {\n  greeting = "Good day";\n}`, language: "javascript" },
      { heading: "The else Statement", body: "", code: `if (hour < 18) {\n  greeting = "Good day";\n} else {\n  greeting = "Good evening";\n}`, language: "javascript" },
      { heading: "The else if Statement", body: "", code: `if (time < 10) {\n  greeting = "Good morning";\n} else if (time < 20) {\n  greeting = "Good day";\n} else {\n  greeting = "Good evening";\n}`, language: "javascript" },
      { heading: "The Switch Statement", body: "Use the switch statement to select one of many code blocks to be executed.", code: `switch (new Date().getDay()) {\n  case 0:\n    day = "Sunday";\n    break;\n  case 1:\n    day = "Monday";\n    break;\n  case 2:\n    day = "Tuesday";\n    break;\n  case 3:\n    day = "Wednesday";\n    break;\n  case 4:\n    day = "Thursday";\n    break;\n  case 5:\n    day = "Friday";\n    break;\n  case 6:\n    day = "Saturday";\n}\n\nconsole.log(day);`, language: "javascript" },
      { heading: "The Ternary Operator", body: "JavaScript also contains a conditional operator that assigns a value to a variable based on some condition.", code: `let voteable = (age < 18) ? "Too young" : "Old enough";`, language: "javascript" },
    ],
  },

  "javascript/dom-navigation": {
    title: "JavaScript DOM Navigation",
    intro: "With the HTML DOM, you can navigate the node tree using node relationships.",
    sections: [
      { heading: "DOM Nodes", body: "According to the HTML DOM standard, everything in an HTML document is a node: The entire document is a document node, every HTML element is an element node, text inside elements forms text nodes, attributes are attribute nodes, and comments are comment nodes." },
      { heading: "Node Relationships", body: "The nodes in the node tree have a hierarchical relationship to each other. The terms parent, child, and sibling are used to describe the relationships.", list: ["In a node tree, the top node is called the root (or root node)", "Every node has exactly one parent, except the root (which has no parent)", "A node can have a number of children", "Siblings (brothers or sisters) are nodes with the same parent"] },
      { heading: "Navigating Between Nodes", body: "You can use the following node properties to navigate between nodes with JavaScript:", code: `// Parent node\nconst x = document.getElementById("demo").parentNode;\n\n// First and last child\nconst y = document.getElementById("01").firstChild;\nconst z = document.getElementById("01").lastChild;\n\n// Children\nconst children = document.getElementById("demo").childNodes;\n\n// Next and previous sibling\nconst next = document.getElementById("01").nextSibling;\nconst prev = document.getElementById("02").previousSibling;`, language: "javascript" },
      { heading: "DOM Root Nodes", body: "There are two special properties that allow access to the full document:", code: `// Returns all child nodes of the document\nconsole.log(document.childNodes);\n\n// Returns the <html> element\nconsole.log(document.documentElement);\n\n// Returns the <body> element\nconsole.log(document.body);\n\n// Returns the <head> element\nconsole.log(document.head);`, language: "javascript" },
    ],
  },

  "javascript/json": {
    title: "JavaScript JSON",
    intro: "JSON stands for JavaScript Object Notation. JSON is a text format for storing and transporting data.",
    sections: [
      { heading: "What is JSON?", body: "JSON stands for JavaScript Object Notation. JSON is a lightweight data interchange format. JSON is language independent. JSON is 'self-describing' and easy to understand.", list: ["JSON is a syntax for storing and exchanging data.", "JSON is text, written with JavaScript object notation.", "JSON is easy for humans to read and write.", "JSON is easy for machines to parse and generate."] },
      { heading: "JSON Syntax", body: "JSON syntax is derived from JavaScript object notation syntax:", list: ["Data is in name/value pairs", "Data is separated by commas", "Curly braces hold objects", "Square brackets hold arrays"] },
      { heading: "JSON Example", body: "", code: `{\n  "employees": [\n    {"firstName":"John", "lastName":"Doe"},\n    {"firstName":"Anna", "lastName":"Smith"},\n    {"firstName":"Peter","lastName":"Jones"}\n  ]\n}`, language: "json" },
      { heading: "JSON.parse()", body: "A common use of JSON is to exchange data to/from a web server. When receiving data from a web server, the data is always a string. Parse the data with JSON.parse(), and the data becomes a JavaScript object.", code: `const obj = JSON.parse('{"name":"John", "age":30, "city":"New York"}');\nconsole.log(obj.name); // John`, language: "javascript" },
      { heading: "JSON.stringify()", body: "When sending data to a web server, the data has to be a string. Convert a JavaScript object into a string with JSON.stringify().", code: `const obj = {name: "John", age: 30, city: "New York"};\nconst myJSON = JSON.stringify(obj);\nconsole.log(myJSON);\n// {"name":"John","age":30,"city":"New York"}`, language: "javascript" },
    ],
  },
};

export const additionalSqlContent: Record<string, TopicContent> = {
  "sql/intro": {
    title: "SQL Introduction",
    intro: "SQL is a standard language for accessing and manipulating databases.",
    sections: [
      { heading: "What is SQL?", body: "SQL stands for Structured Query Language. SQL lets you access and manipulate databases. SQL became a standard of the American National Standards Institute (ANSI) in 1986, and of the International Organization for Standardization (ISO) in 1987." },
      { heading: "What Can SQL Do?", body: "", list: ["SQL can execute queries against a database", "SQL can retrieve data from a database", "SQL can insert records in a database", "SQL can update records in a database", "SQL can delete records from a database", "SQL can create new databases", "SQL can create new tables in a database", "SQL can create stored procedures in a database", "SQL can create views in a database", "SQL can set permissions on tables, procedures, and views"] },
      { heading: "SQL is a Standard - BUT...", body: "Although SQL is an ANSI/ISO standard, there are different versions of the SQL language. However, to be compliant with the ANSI standard, they all support at least the major commands (such as SELECT, UPDATE, DELETE, INSERT, WHERE) in a similar manner." },
      { heading: "RDBMS", body: "RDBMS stands for Relational Database Management System. RDBMS is the basis for SQL, and for all modern database systems such as MS SQL Server, IBM DB2, Oracle, MySQL, and Microsoft Access. The data in RDBMS is stored in database objects called tables. A table is a collection of related data entries and it consists of columns and rows.", code: `-- Example Customers Table\nCustomerID | CustomerName | ContactName | Country\n-----------|--------------|--------------|---------\n1          | Alfreds      | Maria Anders | Germany\n2          | Ana Trujillo | Ana Trujillo | Mexico\n3          | Antonio Moreno | Antonio | Mexico`, language: "sql" },
    ],
  },

  "sql/update": {
    title: "SQL UPDATE Statement",
    intro: "The UPDATE statement is used to modify the existing records in a table.",
    sections: [
      { heading: "The SQL UPDATE Statement", body: "The UPDATE statement is used to modify the existing records in a table.", code: `UPDATE table_name\nSET column1 = value1, column2 = value2, ...\nWHERE condition;`, language: "sql", warning: "Be careful when updating records in a table! Notice the WHERE clause in the UPDATE statement. The WHERE clause specifies which record(s) that should be updated. If you omit the WHERE clause, ALL records in the table will be updated!" },
      { heading: "UPDATE Table", body: "The following SQL statement updates the first customer (CustomerID = 1) with a new contact person and a new city.", code: `UPDATE Customers\nSET ContactName = 'Alfred Schmidt', City = 'Frankfurt'\nWHERE CustomerID = 1;`, language: "sql" },
      { heading: "UPDATE Multiple Records", body: "It is the WHERE clause that determines how many records will be updated. The following SQL statement will update the PostalCode to 00000 for all records where country is 'Mexico':", code: `UPDATE Customers\nSET PostalCode = 00000\nWHERE Country = 'Mexico';`, language: "sql" },
    ],
  },

  "sql/create-table": {
    title: "SQL CREATE TABLE Statement",
    intro: "The CREATE TABLE statement is used to create a new table in a database.",
    sections: [
      { heading: "SQL CREATE TABLE Syntax", body: "", code: `CREATE TABLE table_name (\n  column1 datatype,\n  column2 datatype,\n  column3 datatype,\n  ....\n);\n\n-- Example:\nCREATE TABLE Persons (\n  PersonID int,\n  LastName varchar(255),\n  FirstName varchar(255),\n  Address varchar(255),\n  City varchar(100)\n);`, language: "sql" },
      { heading: "Data Types", body: "", table: { headers: ["Data type", "Description"], rows: [["CHAR(size)", "A FIXED length string (can contain letters, numbers, and special characters)"], ["VARCHAR(size)", "A VARIABLE length string"], ["TEXT(size)", "Holds a string with a maximum length of 65,535 bytes"], ["INTEGER", "A medium integer"], ["FLOAT(size, d)", "A floating point number"], ["DOUBLE(size, d)", "A normal-size floating point number"], ["DATE", "A date in YYYY-MM-DD format"], ["DATETIME(fsp)", "A date and time combination"], ["BOOLEAN", "Zero is considered as false, nonzero values are considered as true"], ["BLOB(size)", "For BLOBs (Binary Large OBjects). Holds up to 65,535 bytes of data"]] } },
      { heading: "Create Table Using Another Table", body: "A copy of an existing table can also be created using CREATE TABLE.", code: `CREATE TABLE new_table_name AS\n  SELECT column1, column2,...\n  FROM existing_table_name\n  WHERE ....;\n\n-- Example:\nCREATE TABLE TestTable AS\nSELECT customerName, contactName\nFROM customers;`, language: "sql" },
    ],
  },
};

export const additionalPythonContent: Record<string, TopicContent> = {
  "python/dictionaries": {
    title: "Python Dictionaries",
    intro: "Dictionaries are used to store data values in key:value pairs.",
    sections: [
      { heading: "Dictionary", body: "Dictionaries are used to store data values in key:value pairs. A dictionary is a collection which is ordered*, changeable and do not allow duplicates. As of Python version 3.7, dictionaries are ordered. In Python 3.6 and earlier, dictionaries are unordered.", code: `thisdict = {\n  "brand": "Ford",\n  "model": "Mustang",\n  "year": 1964\n}\nprint(thisdict)`, language: "python" },
      { heading: "Accessing Items", body: "You can access the items of a dictionary by referring to its key name, inside square brackets:", code: `thisdict = {"brand": "Ford", "model": "Mustang", "year": 1964}\nx = thisdict["model"]\n\n# Or use the .get() method:\nx = thisdict.get("model")`, language: "python" },
      { heading: "Dictionary Methods", body: "", table: { headers: ["Method", "Description"], rows: [["clear()", "Removes all the elements from the dictionary"], ["copy()", "Returns a copy of the dictionary"], ["fromkeys()", "Returns a dictionary with the specified keys and value"], ["get()", "Returns the value of the specified key"], ["items()", "Returns a list containing a tuple for each key value pair"], ["keys()", "Returns a list containing the dictionary's keys"], ["pop()", "Removes the element with the specified key"], ["popitem()", "Removes the last inserted key-value pair"], ["setdefault()", "Returns the value of the specified key. If the key does not exist: insert the key, with the specified value"], ["update()", "Updates the dictionary with the specified key-value pairs"], ["values()", "Returns a list of all the values in the dictionary"]] } },
      { heading: "Loop Through a Dictionary", body: "", code: `thisdict = {"brand": "Ford", "model": "Mustang", "year": 1964}\n\n# Print all key names:\nfor x in thisdict:\n  print(x)\n\n# Print all values:\nfor x in thisdict:\n  print(thisdict[x])\n\n# Or use .values():\nfor x in thisdict.values():\n  print(x)\n\n# Loop keys and values:\nfor x, y in thisdict.items():\n  print(x, y)`, language: "python" },
    ],
  },

  "python/file-handling": {
    title: "Python File Handling",
    intro: "File handling is an important part of any web application. Python has several functions for creating, reading, updating, and deleting files.",
    sections: [
      { heading: "File Handling", body: "The key function for working with files in Python is the open() function. The open() function takes two parameters; filename, and mode.", table: { headers: ["Mode", "Description"], rows: [["r", "Read - Default value. Opens a file for reading, error if the file does not exist"], ["a", "Append - Opens a file for appending, creates the file if it does not exist"], ["w", "Write - Opens a file for writing, creates the file if it does not exist"], ["x", "Create - Creates the specified file, returns an error if the file exists"]] } },
      { heading: "Open a File on the Server", body: "Assume we have a file called 'demofile.txt' that is stored on the server:", code: `# To open the file, use the built-in open() function\nf = open("demofile.txt", "r")\nprint(f.read())\n\n# Read only parts of the file:\nf = open("demofile.txt", "r")\nprint(f.read(5)) # first 5 chars\n\n# Read lines:\nf = open("demofile.txt", "r")\nprint(f.readline())  # one line\n\n# Close the file:\nf.close()`, language: "python" },
      { heading: "Write to an Existing File", body: "", code: `# Open the file with 'a' to append or 'w' to overwrite:\nf = open("demofile2.txt", "a")\nf.write("Now the file has more content!")\nf.close()\n\n# Open and read after appending:\nf = open("demofile2.txt", "r")\nprint(f.read())`, language: "python" },
      { heading: "Create a New File", body: "To create a new file in Python, use the open() method, with one of the following parameters: 'x' - Create, 'a' - Append, 'w' - Write.", code: `# Create a file called 'myfile.txt':\nf = open("myfile.txt", "x")  # Creates empty file\n\n# Or create a file if it does not exist:\nf = open("myfile.txt", "w")`, language: "python" },
      { heading: "Delete a File", body: "To delete a file, you must import the OS module, and run its os.remove() function:", code: `import os\nos.remove("demofile.txt")\n\n# Check if file exists first:\nimport os\nif os.path.exists("demofile.txt"):\n  os.remove("demofile.txt")\nelse:\n  print("The file does not exist")`, language: "python" },
    ],
  },

  "python/modules": {
    title: "Python Modules",
    intro: "What is a Module? Consider a module to be the same as a code library. A file containing a set of functions you want to include in your application.",
    sections: [
      { heading: "Create a Module", body: "To create a module just save the code you want in a file with the file extension .py:", code: `# Save this code in a file named mymodule.py\ndef greeting(name):\n  print("Hello, " + name)`, language: "python" },
      { heading: "Use a Module", body: "Now we can use the module we just created, by using the import statement:", code: `import mymodule\nmymodule.greeting("Jonathan")`, language: "python" },
      { heading: "Variables in Module", body: "The module can contain functions, but also variables of all types (arrays, dictionaries, objects etc):", code: `# mymodule.py:\nperson1 = {\n  "name": "John",\n  "age": 36,\n  "country": "Norway"\n}\n\n# Use it:\nimport mymodule\na = mymodule.person1["age"]\nprint(a)`, language: "python" },
      { heading: "Built-in Modules", body: "There are several built-in modules in Python, which you can import whenever you like.", code: `import platform\nx = platform.system()\nprint(x)  # Windows, Linux, or Darwin\n\nimport math\nprint(math.pi)  # 3.141592653589793\nprint(math.sqrt(64))  # 8.0\n\nimport random\nprint(random.randrange(1, 10))  # Random number 1-9\n\nimport datetime\nx = datetime.datetime.now()\nprint(x)`, language: "python" },
    ],
  },

  "python/iterators": {
    title: "Python Iterators",
    intro: "An iterator is an object that contains a countable number of values. An iterator is an object that can be iterated upon, meaning that you can traverse through all the values.",
    sections: [
      { heading: "Iterator vs Iterable", body: "Lists, tuples, dictionaries, and sets are all iterable objects. They are iterable containers which you can get an iterator from. All these objects have a iter() method which is used to get an iterator:", code: `mytuple = ("apple", "banana", "cherry")\nmyit = iter(mytuple)\n\nprint(next(myit))\nprint(next(myit))\nprint(next(myit))`, language: "python" },
      { heading: "Create an Iterator", body: "To create an object/class as an iterator you have to implement the methods __iter__() and __next__() to your object.", code: `class MyNumbers:\n  def __iter__(self):\n    self.a = 1\n    return self\n\n  def __next__(self):\n    if self.a <= 20:\n      x = self.a\n      self.a += 1\n      return x\n    else:\n      raise StopIteration\n\nmyclass = MyNumbers()\nmyiter = iter(myclass)\n\nfor x in myiter:\n  print(x)`, language: "python" },
    ],
  },
};

export const additionalReactContent: Record<string, TopicContent> = {
  "react/components": {
    title: "React Components",
    intro: "Components are independent and reusable bits of code. They serve the same purpose as JavaScript functions, but work in isolation and return HTML.",
    sections: [
      { heading: "Create Your First Component", body: "When creating a React component, the component's name MUST start with an upper case letter.", code: `function Car() {\n  return <h2>Hi, I am a Car!</h2>;\n}\n\nexport default Car;`, language: "javascript" },
      { heading: "Class Component", body: "A class component must include the extends React.Component statement. This statement creates an inheritance to React.Component, and gives your component access to React.Component's functions. The component also requires a render() method, this method returns HTML.", code: `import React from 'react';\n\nclass Car extends React.Component {\n  render() {\n    return <h2>Hi, I am a Car!</h2>;\n  }\n}\n\nexport default Car;`, language: "javascript" },
      { heading: "Component in Component", body: "We can refer to components inside other components:", code: `function Car() {\n  return <h2>I am a Car!</h2>;\n}\n\nfunction Garage() {\n  return (\n    <>\n      <h1>Who lives in my Garage?</h1>\n      <Car />\n    </>\n  );\n}\n\nexport default Garage;`, language: "javascript" },
      { heading: "Props", body: "Props are arguments passed into React components. Props are passed to components via HTML attributes.", code: `function Car(props) {\n  return <h2>I am a {props.color} Car!</h2>;\n}\n\nfunction Garage() {\n  return (\n    <>\n      <h1>Who lives in my garage?</h1>\n      <Car color="red"/>\n    </>\n  );\n}`, language: "javascript" },
    ],
  },

  "react/hooks-intro": {
    title: "React Hooks Introduction",
    intro: "Hooks were added to React in version 16.8. Hooks allow function components to have access to state and other React features.",
    sections: [
      { heading: "What is a Hook?", body: "Hooks allow us to 'hook' into React features such as state and lifecycle methods.", code: `import React, { useState } from "react";\n\nfunction FavoriteColor() {\n  const [color, setColor] = useState("red");\n\n  return (\n    <>\n      <h1>My favorite color is {color}!</h1>\n      <button\n        type="button"\n        onClick={() => setColor("blue")}\n      >Blue</button>\n    </>\n  )\n}`, language: "javascript" },
      { heading: "Hook Rules", body: "There are 3 rules for hooks:", list: ["Hooks can only be called inside React function components.", "Hooks can only be called at the top level of a component.", "Hooks cannot be conditional."] },
      { heading: "Built-in React Hooks", body: "", table: { headers: ["Hook", "Description"], rows: [["useState", "Allows us to track state in a function component"], ["useEffect", "Allows you to perform side effects in your components"], ["useContext", "Allows you to manage global state without passing props through every component"], ["useRef", "Allows you to persist values between renders without re-rendering"], ["useReducer", "Is similar to useState, but lets you move the state update logic into a single function outside your component"], ["useCallback", "Returns a memoized callback function"], ["useMemo", "Returns a memoized value"], ["useId", "Can generate unique IDs"]] } },
    ],
  },

  "react/use-context": {
    title: "React useContext Hook",
    intro: "React Context is a way to manage state globally. It can be used together with the useState Hook to share state between deeply nested components.",
    sections: [
      { heading: "The Problem", body: "State should be held by the highest parent component in the stack that requires access to the state. If you have state in the top-level component and need to pass it to a component 5 levels down, you would need to pass props through each level (prop drilling)." },
      { heading: "The Solution: useContext", body: "The solution is to create context! Create context, provide context, consume context.", code: `import { useState, createContext, useContext } from "react";\n\n// Create context\nconst UserContext = createContext();\n\nfunction Component1() {\n  const [user, setUser] = useState("Jesse Hall");\n\n  return (\n    <UserContext.Provider value={user}>\n      <h1>{\`Hello \${user}!\`}</h1>\n      <Component2 />\n    </UserContext.Provider>\n  );\n}\n\nfunction Component5() {\n  const user = useContext(UserContext);\n\n  return (\n    <>\n      <h1>Component 5</h1>\n      <h2>{\`Hello \${user} again!\`}</h2>\n    </>\n  );\n}`, language: "javascript" },
    ],
  },
};

export const additionalJavaContent: Record<string, TopicContent> = {
  "java/intro": {
    title: "Java Introduction",
    intro: "Java is a popular programming language, created in 1995. It is owned by Oracle, and more than 3 billion devices run Java.",
    sections: [
      { heading: "What is Java?", body: "Java is a popular programming language, created in 1995. It is owned by Oracle, and more than 3 billion devices run Java.", list: ["Java works on different platforms (Windows, Mac, Linux, Raspberry Pi, etc.)", "It is one of the most popular programming language in the world", "It has a large demand in the current job market", "It is easy to learn and simple to use", "It is open-source and free", "It is secure, fast and powerful", "It has a huge community support"] },
      { heading: "Java Quickstart", body: "In Java, every application begins with a class name, and that class must match the filename. Let's create our first Java file, called Main.java:", code: `public class Main {\n  public static void main(String[] args) {\n    System.out.println("Hello World");\n  }\n}`, language: "java" },
      { heading: "Output", body: "The output will be:", code: `Hello World`, language: "text" },
    ],
  },

  "java/arrays": {
    title: "Java Arrays",
    intro: "Arrays are used to store multiple values in a single variable, instead of declaring separate variables for each value.",
    sections: [
      { heading: "Declare an Array", body: "To declare an array, define the variable type with square brackets:", code: `String[] cars;\n\n// Declare and initialize:\nString[] cars = {"Volvo", "BMW", "Ford", "Mazda"};`, language: "java" },
      { heading: "Access the Elements of an Array", body: "You access an array element by referring to the index number. Array indexes start with 0:", code: `String[] cars = {"Volvo", "BMW", "Ford", "Mazda"};\nSystem.out.println(cars[0]); // Outputs Volvo`, language: "java" },
      { heading: "Loop Through an Array", body: "You can loop through the array elements with the for loop, and use the length property to specify how many times the loop should run:", code: `String[] cars = {"Volvo", "BMW", "Ford", "Mazda"};\nfor (int i = 0; i < cars.length; i++) {\n  System.out.println(cars[i]);\n}\n\n// For-each loop:\nfor (String i : cars) {\n  System.out.println(i);\n}`, language: "java" },
      { heading: "Multidimensional Arrays", body: "A multidimensional array is an array of arrays.", code: `int[][] myNumbers = { {1, 2, 3, 4}, {5, 6, 7} };\nSystem.out.println(myNumbers[1][2]); // Outputs 7\n\n// Loop through:\nfor (int i = 0; i < myNumbers.length; ++i) {\n  for (int j = 0; j < myNumbers[i].length; ++j) {\n    System.out.println(myNumbers[i][j]);\n  }\n}`, language: "java" },
    ],
  },

  "java/hashmap": {
    title: "Java HashMap",
    intro: "In the ArrayList chapter, you learned that Arrays store items as an ordered collection, and you have to access them with an index number (int type). A HashMap however, store items in key/value pairs, and you can access them by an index of another type.",
    sections: [
      { heading: "Java HashMap", body: "A HashMap however, store items in key/value pairs, and you can access them by an index of another type (e.g. a String).", code: `import java.util.HashMap;\n\npublic class Main {\n  public static void main(String[] args) {\n    // Create a HashMap object called capitalCities\n    HashMap<String, String> capitalCities = new HashMap<String, String>();\n\n    // Add keys and values (Country, City)\n    capitalCities.put("England", "London");\n    capitalCities.put("Germany", "Berlin");\n    capitalCities.put("Norway", "Oslo");\n    capitalCities.put("USA", "Washington DC");\n    System.out.println(capitalCities);\n  }\n}`, language: "java" },
      { heading: "Access an Item", body: "Use the get() method and refer to the key:", code: `capitalCities.get("England"); // Returns "London"`, language: "java" },
      { heading: "Loop Through a HashMap", body: "", code: `// Print keys:\nfor (String i : capitalCities.keySet()) {\n  System.out.println(i);\n}\n\n// Print values:\nfor (String i : capitalCities.values()) {\n  System.out.println(i);\n}\n\n// Print keys and values:\nfor (String i : capitalCities.keySet()) {\n  System.out.println("key: " + i + " value: " + capitalCities.get(i));\n}`, language: "java" },
    ],
  },
};

export const additionalPhpContent: Record<string, TopicContent> = {
  "php/arrays": {
    title: "PHP Arrays",
    intro: "An array stores multiple values in one single variable.",
    sections: [
      { heading: "Create an Array", body: "In PHP, the array() function is used to create an array. In PHP, there are three types of arrays: Indexed arrays, Associative arrays, Multidimensional arrays.", code: `<?php\n$cars = array("Volvo", "BMW", "Toyota");\necho "I like " . $cars[0] . ", " . $cars[1] . " and " . $cars[2] . ".";\n?>`, language: "php" },
      { heading: "PHP Indexed Arrays", body: "There are two ways to create indexed arrays:", code: `<?php\n// Automatic:\n$cars = array("Volvo", "BMW", "Toyota");\n\n// Manual:\n$cars[0] = "Volvo";\n$cars[1] = "BMW";\n$cars[2] = "Toyota";\n?>`, language: "php" },
      { heading: "PHP Associative Arrays", body: "Associative arrays are arrays that use named keys that you assign to them.", code: `<?php\n$age = array("Peter"=>"35", "Ben"=>"37", "Joe"=>"43");\n\n// Or define it like this:\n$age['Peter'] = "35";\n$age['Ben'] = "37";\n$age['Joe'] = "43";\n\necho "Peter is " . $age['Peter'] . " years old.";\n?>`, language: "php" },
      { heading: "Loop Through an Associative Array", body: "To loop through and print all the values of an associative array, you could use a foreach loop:", code: `<?php\n$age = array("Peter"=>"35", "Ben"=>"37", "Joe"=>"43");\n\nforeach($age as $x => $x_value) {\n  echo "Key=" . $x . ", Value=" . $x_value;\n  echo "<br>";\n}\n?>`, language: "php" },
    ],
  },

  "php/sessions": {
    title: "PHP Sessions",
    intro: "A session is a way to store information (in variables) to be used across multiple pages. Unlike cookies, the information is not stored on the users computer.",
    sections: [
      { heading: "What is a PHP Session?", body: "When you work with an application, you open it, do some changes, and then you close it. This is much like a Session. The computer knows who you are. It knows when you start the application and when you end. But on the internet there is one problem: the web server does not know who you are or what you do, because the HTTP address doesn't maintain state. Session variables solve this problem by storing user information to be used across multiple pages." },
      { heading: "Start a PHP Session", body: "A session is started with the session_start() function. Session variables are set with the PHP global variable: $_SESSION.", code: `<?php\n// Start the session\nsession_start();\n?>\n<!DOCTYPE html>\n<html>\n<body>\n\n<?php\n// Set session variables\n$_SESSION["favcolor"] = "green";\n$_SESSION["favanimal"] = "cat";\necho "Session variables are set.";\n?>\n\n</body>\n</html>`, language: "php" },
      { heading: "Get PHP Session Variable Values", body: "Next, we create another page called 'demo_session2.php'. From this page, we will access the session information we set on the first page ('demo_session1.php').", code: `<?php\nsession_start();\n?>\n<!DOCTYPE html>\n<html>\n<body>\n\n<?php\n// Echo session variables that were set on previous page\necho "Favorite color is " . $_SESSION["favcolor"] . ".<br>";\necho "Favorite animal is " . $_SESSION["favanimal"] . ".";\n?>\n\n</body>\n</html>`, language: "php" },
      { heading: "Destroy a PHP Session", body: "To remove all global session variables and destroy the session, use session_unset() and session_destroy():", code: `<?php\nsession_start();\n?>\n<!DOCTYPE html>\n<html>\n<body>\n\n<?php\n// remove all session variables\nsession_unset();\n\n// destroy the session\nsession_destroy();\n?>\n\n</body>\n</html>`, language: "php" },
    ],
  },
};

export const additionalDjangoContent: Record<string, TopicContent> = {
  "django/views": {
    title: "Django Views",
    intro: "A view is a function or class that takes a web request and returns a web response. This response can be the HTML contents of a Web page, or a redirect, or a 404 error, or an XML document, or an image, etc.",
    sections: [
      { heading: "Django Views", body: "Django views are Python functions that take a URL request as a parameter and return an HTTP response or an HTTP error response, like a 404 error.", code: `from django.http import HttpResponse\nfrom django.template import loader\n\ndef index(request):\n  template = loader.get_template('myfirst.html')\n  return HttpResponse(template.render())`, language: "python" },
      { heading: "URLs", body: "Now we need to make sure that the '/testing/' URL points to the correct view. Open the urls.py file and add the include module in the import statement, and also add a path() function in the urlpatterns[] list.", code: `from django.contrib import admin\nfrom django.urls import include, path\n\nurlpatterns = [\n  path('members/', include('members.urls')),\n  path('admin/', admin.site.urls),\n]`, language: "python" },
    ],
  },

  "django/templates": {
    title: "Django Templates",
    intro: "In Django, a template is a file where you describe how the result should be represented. Templates are often .html files, with HTML code describing the layout of a web page, but it can also be in other file formats to present other results.",
    sections: [
      { heading: "Create a Template Folder", body: "When Django searches for templates, it looks in all the app's templates folders in the project's INSTALLED_APPS.", code: `myworld/\n├── manage.py\n├── myworld/\n│   └── settings.py\n└── members/\n    └── templates/\n        └── myfirst.html`, language: "text" },
      { heading: "Create a Template", body: "Create an HTML file and place it in the templates folder:", code: `<!DOCTYPE html>\n<html>\n<body>\n\n<h1>Hello World!</h1>\n<p>Welcome to my first Django project!</p>\n\n</body>\n</html>`, language: "html" },
      { heading: "Modify the View", body: "Open the views.py file and replace the index view with this:", code: `from django.http import HttpResponse\nfrom django.template import loader\n\ndef index(request):\n  template = loader.get_template('myfirst.html')\n  return HttpResponse(template.render())`, language: "python" },
      { heading: "Django Template Tags", body: "In Django templates, you can use template tags to insert data or perform logic:", code: `{# This is a comment #}\n{{ variable }}\n{% tag %}\n\n<!-- Example: -->\n<h1>Hello {{ name }}!</h1>\n\n{% for member in members %}\n  <p>{{ member.firstname }}</p>\n{% endfor %}\n\n{% if user.is_authenticated %}\n  <p>Welcome back!</p>\n{% else %}\n  <p>Please log in.</p>\n{% endif %}`, language: "html" },
    ],
  },
};

export const additionalNumpyContent: Record<string, TopicContent> = {
  "numpy/array-indexing": {
    title: "NumPy Array Indexing",
    intro: "Array indexing is the same as accessing an array element. You can access an array element by referring to its index number.",
    sections: [
      { heading: "Access Array Elements", body: "The indexes in NumPy arrays start with 0, meaning that the first element has index 0, and the second has index 1 etc.", code: `import numpy as np\n\narr = np.array([1, 2, 3, 4])\n\nprint(arr[0])  # 1\nprint(arr[1])  # 2\nprint(arr[2] + arr[3])  # 7`, language: "python" },
      { heading: "Access 2-D Arrays", body: "To access elements from 2-D arrays we can use comma separated integers representing the dimension and the index of the element.", code: `import numpy as np\n\narr = np.array([[1,2,3,4,5], [6,7,8,9,10]])\n\nprint('2nd element on 1st row: ', arr[0, 1])  # 2\nprint('5th element on 2nd row: ', arr[1, 4])  # 10`, language: "python" },
      { heading: "Negative Indexing", body: "Use negative indexing to access an array from the end.", code: `import numpy as np\n\narr = np.array([[1,2,3,4,5], [6,7,8,9,10]])\n\nprint('Last element from 2nd dim: ', arr[1, -1])  # 10`, language: "python" },
    ],
  },
};

export const additionalPandasContent: Record<string, TopicContent> = {
  "pandas/series": {
    title: "Pandas Series",
    intro: "A Pandas Series is like a column in a table. It is a one-dimensional array holding data of any type.",
    sections: [
      { heading: "Create a Simple Pandas Series from a list", body: "", code: `import pandas as pd\n\na = [1, 7, 2]\n\nmyvar = pd.Series(a)\n\nprint(myvar)`, language: "python" },
      { heading: "Labels", body: "If nothing else is specified, the values are labeled with their index number. First value has index 0, second value has index 1 etc. This label can be used to access a specified value.", code: `import pandas as pd\n\na = [1, 7, 2]\n\nmyvar = pd.Series(a)\n\nprint(myvar[0])  # 1`, language: "python" },
      { heading: "Create Labels", body: "With the index argument, you can name your own labels.", code: `import pandas as pd\n\na = [1, 7, 2]\n\nmyvar = pd.Series(a, index = ["x", "y", "z"])\n\nprint(myvar)\n\nprint(myvar["y"])  # 7`, language: "python" },
      { heading: "Key/Value Objects as Series", body: "You can also use a key/value object, like a dictionary, when creating a Series.", code: `import pandas as pd\n\ncalories = {"day1": 420, "day2": 380, "day3": 390}\n\nmyvar = pd.Series(calories)\n\nprint(myvar)`, language: "python" },
    ],
  },

  "pandas/cleaning-data": {
    title: "Pandas - Cleaning Data",
    intro: "Data cleaning means fixing bad data in your data set. Bad data could be empty cells, data in wrong format, wrong data, or duplicates.",
    sections: [
      { heading: "Data Cleaning", body: "The process of data cleaning can be split into several steps:", list: ["Step 1: Remove rows with empty cells", "Step 2: Fix wrong format", "Step 3: Fix wrong data", "Step 4: Remove duplicates"] },
      { heading: "Remove Rows with Empty Cells", body: "One way to deal with empty cells is to remove rows that contain empty cells. This is usually OK, since data sets can be very big, and removing a few rows will not have a big impact on the result.", code: `import pandas as pd\n\ndf = pd.read_csv('data.csv')\n\nnew_df = df.dropna()\n\nprint(new_df.to_string())`, language: "python" },
      { heading: "Replace Empty Values", body: "Another way of dealing with empty cells is to insert a new value instead. This way you do not have to delete entire rows just because of some empty cells. The fillna() method allows us to replace empty cells with a value:", code: `import pandas as pd\n\ndf = pd.read_csv('data.csv')\n\ndf.fillna(130, inplace = True)`, language: "python" },
    ],
  },
};

export const additionalCppContent: Record<string, TopicContent> = {
  "cpp/vectors": {
    title: "C++ Vectors",
    intro: "A vector in C++ is like a resizable array. You can add and remove elements from the end, and access elements by their index.",
    sections: [
      { heading: "C++ Vectors", body: "A vector is a sequence container that can change in size. In C++, a vector is defined in the <vector> header.", code: `#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n  // Create a vector called cars that will store strings\n  vector<string> cars = {"Volvo", "BMW", "Ford", "Mazda"};\n\n  // Print vector elements\n  for (string car : cars) {\n    cout << car << "\\n";\n  }\n  return 0;\n}`, language: "cpp" },
      { heading: "Vector Methods", body: "", table: { headers: ["Function", "Description"], rows: [["push_back()", "Adds an element to the end of the vector"], ["pop_back()", "Removes the last element of the vector"], ["at(index)", "Returns the element at the specified index"], ["size()", "Returns the number of elements in the vector"], ["clear()", "Removes all elements from the vector"], ["empty()", "Returns true if the vector is empty"], ["front()", "Returns the first element of the vector"], ["back()", "Returns the last element of the vector"]] } },
      { heading: "Add and Remove Elements", body: "", code: `vector<string> cars = {"Volvo", "BMW", "Ford"};\n\n// Add element to end\ncars.push_back("Tesla");\n\n// Remove last element\ncars.pop_back();\n\n// Access element\ncout << cars.at(0); // Volvo\n\n// Size\ncout << cars.size(); // 3`, language: "cpp" },
    ],
  },
};

export const additionalXmlContent: Record<string, TopicContent> = {
  "xml/syntax": {
    title: "XML Syntax Rules",
    intro: "The syntax rules of XML are very simple and logical. The rules are easy to learn, and easy to use.",
    sections: [
      { heading: "XML Documents Must Have a Root Element", body: "XML documents must contain one root element that is the parent of all other elements:", code: `<root>\n  <child>\n    <subchild>.....</subchild>\n  </child>\n</root>`, language: "xml" },
      { heading: "The XML Prolog", body: "This line is called the XML prolog. It is optional, but if it exists, it must come first in the document.", code: `<?xml version="1.0" encoding="UTF-8"?>`, language: "xml" },
      { heading: "All XML Elements Must Have a Closing Tag", body: "In HTML, you can sometimes omit the closing tag. In XML, it is illegal to omit the closing tag. All elements must have a closing tag:", code: `<p>This is a paragraph.</p>\n<br />   <!-- This is a self-closing tag -->`, language: "xml" },
      { heading: "XML Tags are Case Sensitive", body: "XML tags are case sensitive. The tag <Letter> is different from the tag <letter>. Opening and closing tags must be written with the same case:", code: `<!-- This is wrong: -->\n<Message>This is incorrect</message>\n\n<!-- This is correct: -->\n<message>This is correct</message>`, language: "xml" },
      { heading: "XML Attribute Values Must Always Be Quoted", body: "XML elements can have attributes in name/value pairs just like in HTML. In XML, the attribute values must always be quoted:", code: `<!-- Wrong: -->\n<note date=12/11/2007>\n\n<!-- Correct: -->\n<note date="12/11/2007">`, language: "xml" },
    ],
  },
};
