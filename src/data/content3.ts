import { TopicContent } from "./content";

export const extraHtmlContent: Record<string, TopicContent> = {
  "html/block-inline": {
    title: "HTML Block and Inline Elements",
    intro: "Every HTML element has a default display value, depending on what type of element it is. The two most common display values are block and inline.",
    sections: [
      { heading: "Block-level Elements", body: "A block-level element always starts on a new line, and the browsers automatically add some space (a margin) before and after the element. A block-level element always takes up the full width available (stretches out to the left and right as far as it can). The <div> element is a block-level element.", list: ["<address>", "<article>", "<aside>", "<blockquote>", "<canvas>", "<dd>", "<div>", "<dl>", "<dt>", "<fieldset>", "<figcaption>", "<figure>", "<footer>", "<form>", "<h1>-<h6>", "<header>", "<hr>", "<li>", "<main>", "<nav>", "<noscript>", "<ol>", "<p>", "<pre>", "<section>", "<table>", "<tfoot>", "<ul>", "<video>"] },
      { heading: "Inline Elements", body: "An inline element does not start on a new line. An inline element only takes up as much width as necessary. This is an inline <span> element inside a paragraph.", list: ["<a>", "<abbr>", "<acronym>", "<b>", "<bdo>", "<big>", "<br>", "<button>", "<cite>", "<code>", "<dfn>", "<em>", "<i>", "<img>", "<input>", "<kbd>", "<label>", "<map>", "<object>", "<output>", "<q>", "<samp>", "<script>", "<select>", "<small>", "<span>", "<strong>", "<sub>", "<sup>", "<textarea>", "<time>", "<tt>", "<var>"] },
      { heading: "The <div> Element", body: "The <div> element is often used as a container for other HTML elements. The <div> element has no required attributes, but style, class and id are common. When used together with CSS, the <div> element can be used to style blocks of content.", code: `<div style="background-color:black;color:white;padding:20px;">\n  <h2>London</h2>\n  <p>London is the capital city of England.</p>\n</div>`, language: "html" },
      { heading: "The <span> Element", body: "The <span> element is an inline container used to mark up a part of a text, or a part of a document. The <span> element has no required attributes, but style, class and id are common.", code: `<p>My mother has <span style="color:blue;font-weight:bold;">blue</span> eyes and my father has <span style="color:darkorange;font-weight:bold;">dark orange</span> eyes.</p>`, language: "html" },
    ],
  },

  "html/classes": {
    title: "HTML Classes",
    intro: "The HTML class attribute is used to specify a class for an HTML element. Multiple HTML elements can share the same class.",
    sections: [
      { heading: "Using The class Attribute", body: "The class attribute is often used to point to a class name in a style sheet. It can also be used by a JavaScript to access and manipulate elements with the specific class name.", code: `<!DOCTYPE html>\n<html>\n<head>\n<style>\n.city {\n  background-color: tomato;\n  color: white;\n  border: 2px solid black;\n  margin: 20px;\n  padding: 20px;\n}\n</style>\n</head>\n<body>\n\n<div class="city">\n  <h2>London</h2>\n  <p>London is the capital of England.</p>\n</div>\n\n<div class="city">\n  <h2>Paris</h2>\n  <p>Paris is the capital of France.</p>\n</div>\n\n</body>\n</html>`, language: "html" },
      { heading: "Multiple Classes", body: "HTML elements can belong to more than one class. To define multiple classes, separate the class names with a space, e.g. <div class='city main'>. The element will be styled according to all the classes specified.", code: `<h2 class="city main">London</h2>\n<h2 class="city">Paris</h2>\n<h2 class="city">Tokyo</h2>`, language: "html" },
      { heading: "Different Elements Can Share Same Class", body: "Different HTML elements can point to the same class name:", code: `<h2 class="city">Paris</h2>\n<p class="city">Paris is the capital of France</p>`, language: "html" },
      { heading: "Use of The class Attribute in JavaScript", body: "The class name can also be used by JavaScript to perform certain tasks for specific elements. JavaScript can access elements with a specific class name with the getElementsByClassName() method:", code: `function myFunction() {\n  var x = document.getElementsByClassName("city");\n  for (var i = 0; i < x.length; i++) {\n    x[i].style.display = "none";\n  }\n}`, language: "javascript" },
    ],
  },

  "html/id": {
    title: "HTML id Attribute",
    intro: "The HTML id attribute is used to specify a unique id for an HTML element. You cannot have more than one element with the same id in an HTML document.",
    sections: [
      { heading: "Using The id Attribute", body: "The id attribute specifies a unique id for an HTML element. The value of the id attribute must be unique within the HTML document. The id attribute is used to point to a specific style declaration in a style sheet. It is also used by JavaScript to access and manipulate the element with the specific id.", code: `<!DOCTYPE html>\n<html>\n<head>\n<style>\n#myHeader {\n  background-color: lightblue;\n  color: black;\n  padding: 40px;\n  text-align: center;\n}\n</style>\n</head>\n<body>\n\n<h1 id="myHeader">My Header</h1>\n\n</body>\n</html>`, language: "html" },
      { heading: "Difference Between Class and ID", body: "A class name can be used by multiple HTML elements, while an id name must only be used by one HTML element within the page.", note: "Note: The id name must contain at least one character, cannot start with a number, and must not contain whitespaces (spaces, tabs, etc.)." },
      { heading: "HTML Bookmarks with ID and Links", body: "HTML bookmarks are used to allow readers to jump to specific parts of a webpage. Bookmarks can be useful if a page is very long. To create a bookmark - first create the bookmark, then add a link to it.", code: `<!-- Create a bookmark: -->\n<h2 id="C4">Chapter 4</h2>\n\n<!-- Add a link to the bookmark: -->\n<a href="#C4">Jump to Chapter 4</a>\n\n<!-- From another page: -->\n<a href="html_demo.html#C4">Jump to Chapter 4</a>`, language: "html" },
    ],
  },

  "html/quotations": {
    title: "HTML Quotation and Citation Elements",
    intro: "In this chapter we will go through the <blockquote>, <q>, <abbr>, <address>, <cite>, and <bdo> HTML elements.",
    sections: [
      { heading: "HTML <blockquote> for Quotations", body: "The HTML <blockquote> element defines a section that is quoted from another source. Browsers usually indent <blockquote> elements.", code: `<p>Here is a quote from WWF's website:</p>\n<blockquote cite="http://www.worldwildlife.org/who/index.html">\nFor 60 years, WWF has worked to help people and nature thrive.\n</blockquote>`, language: "html" },
      { heading: "HTML <q> for Short Quotations", body: "The HTML <q> tag defines a short quotation. Browsers normally insert quotation marks around the quotation.", code: `<p>WWF's goal is to: <q>Build a future where people live in harmony with nature.</q></p>`, language: "html" },
      { heading: "HTML <abbr> for Abbreviations", body: "The HTML <abbr> tag defines an abbreviation or an acronym, like 'HTML', 'CSS', 'Mr.', 'Dr.', 'ASAP', 'ATM'.", code: `<p>The <abbr title="World Health Organization">WHO</abbr> was founded in 1948.</p>`, language: "html" },
      { heading: "HTML <address> for Contact Information", body: "The HTML <address> tag defines the contact information for the author/owner of a document or an article. The contact information can be an email address, URL, physical address, phone number, social media handle, etc.", code: `<address>\nWritten by John Doe.<br>\nVisit us at:<br>\nExample.com<br>\nBox 564, Disneyland<br>\nUSA\n</address>`, language: "html" },
      { heading: "HTML <cite> for Work Title", body: "The HTML <cite> tag defines the title of a creative work (e.g. a book, a poem, a song, a movie, a painting, a sculpture, etc.).", code: `<p><cite>The Scream</cite> by Edvard Munch. Painted in 1893.</p>`, language: "html" },
      { heading: "HTML <bdo> for Bi-Directional Override", body: "BDO stands for Bi-Directional Override. The HTML <bdo> tag is used to override the current text direction:", code: `<bdo dir="rtl">This text will be written from right to left</bdo>`, language: "html" },
    ],
  },

  "html/comments": {
    title: "HTML Comments",
    intro: "HTML comments are not displayed in the browser, but they can help document your HTML source code.",
    sections: [
      { heading: "HTML Comment Tag", body: "You can add comments to your HTML source by using the following syntax:", code: `<!-- Write your comments here -->`, language: "html" },
      { heading: "Add Comments", body: "With comments you can place notifications and reminders in your HTML code:", code: `<!-- This is a comment -->\n\n<p>This is a paragraph.</p>\n\n<!-- Remember to add more information here -->`, language: "html" },
      { heading: "Hide Content", body: "Comments can be used to hide content. This can be helpful if you hide content temporarily:", code: `<p>This is a paragraph.</p>\n\n<!-- <p>This paragraph is hidden.</p> -->`, language: "html" },
      { heading: "Hide Inline Content", body: "Comments can be used to hide parts in the middle of the HTML code.", code: `<p>This <!-- great text --> is a paragraph.</p>`, language: "html" },
      { heading: "HTML Comment Best Practices", body: "", list: ["Use comments to explain complex code", "Use comments to identify sections of a page", "Use comments when testing/debugging", "Don't write comments that are redundant or obvious", "Keep comments up to date as code changes"] },
    ],
  },

  "html/colors": {
    title: "HTML Colors",
    intro: "HTML colors are specified with predefined color names, or with RGB, HEX, HSL, RGBA, or HSLA values.",
    sections: [
      { heading: "Color Names", body: "In HTML, a color can be specified by using a color name. HTML supports 140 standard color names.", code: `<h1 style="background-color:DodgerBlue;">Hello World</h1>\n<p style="background-color:Tomato;">Lorem ipsum...</p>`, language: "html" },
      { heading: "Background Color", body: "You can set the background color for HTML elements:", code: `<h1 style="background-color:DodgerBlue;">Hello World</h1>\n<p style="background-color:Tomato;">Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat volutpat.</p>`, language: "html" },
      { heading: "Text Color", body: "You can set the color of text:", code: `<h1 style="color:Tomato;">Hello World</h1>\n<p style="color:DodgerBlue;">Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat volutpat.</p>`, language: "html" },
      { heading: "Border Color", body: "You can set the color of borders:", code: `<h1 style="border:2px solid Tomato;">Hello World</h1>\n<h1 style="border:2px solid DodgerBlue;">Hello World</h1>\n<h1 style="border:2px solid Violet;">Hello World</h1>`, language: "html" },
      { heading: "Color Values", body: "In HTML, colors can also be specified using RGB values, HEX values, HSL values, RGBA values, and HSLA values:", code: `<h1 style="background-color:rgb(255, 99, 71);">...</h1>\n<h1 style="background-color:#ff6347;">...</h1>\n<h1 style="background-color:hsl(9, 100%, 64%);">...</h1>\n<h1 style="background-color:rgba(255, 99, 71, 0.5);">...</h1>\n<h1 style="background-color:hsla(9, 100%, 64%, 0.5);">...</h1>`, language: "html" },
    ],
  },

  "html/head": {
    title: "HTML - The Head Element",
    intro: "The HTML <head> element is a container for the following elements: <title>, <style>, <meta>, <link>, <script>, and <base>.",
    sections: [
      { heading: "The HTML <head> Element", body: "The <head> element is a container for metadata (data about data) and is placed between the <html> tag and the <body> tag. HTML metadata is data about the HTML document. Metadata is not displayed. Metadata typically defines the document title, character set, styles, scripts, and other meta information.", code: `<!DOCTYPE html>\n<html>\n<head>\n  <title>My Page Title</title>\n  <meta charset="UTF-8">\n  <meta name="description" content="Free Web tutorials">\n  <meta name="keywords" content="HTML, CSS, JavaScript">\n  <meta name="author" content="John Doe">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <link rel="stylesheet" href="styles.css">\n</head>\n<body>\n  <p>The content of the document......</p>\n</body>\n</html>`, language: "html" },
      { heading: "The HTML <title> Element", body: "The <title> element defines the title of the document. The title must be text-only, and it is shown in the browser's title bar or in the page's tab. The <title> element is required in HTML documents!", list: ["defines a title in the browser toolbar", "provides a title for the page when it is added to favorites", "displays a title for the page in search engine-results"] },
      { heading: "The HTML <style> Element", body: "The <style> element is used to define style information for a single HTML page:", code: `<style>\n  body {background-color: powderblue;}\n  h1 {color: red;}\n  p {color: blue;}\n</style>`, language: "html" },
      { heading: "The HTML <link> Element", body: "The <link> element defines the relationship between the current document and an external resource. The <link> tag is most often used to link to external style sheets:", code: `<link rel="stylesheet" href="mystyle.css">`, language: "html" },
      { heading: "The HTML <meta> Element", body: "The <meta> element is typically used to specify the character set, page description, keywords, author of the document, and viewport settings.", code: `<!-- Define the character set used: -->\n<meta charset="UTF-8">\n\n<!-- Define keywords for search engines: -->\n<meta name="keywords" content="HTML, CSS, JavaScript">\n\n<!-- Define a description of your web page: -->\n<meta name="description" content="Free Web tutorials">\n\n<!-- Define the author of a page: -->\n<meta name="author" content="John Doe">\n\n<!-- Refresh document every 30 seconds: -->\n<meta http-equiv="refresh" content="30">`, language: "html" },
      { heading: "Setting The Viewport", body: "The viewport is the user's visible area of a web page. It varies with the device - it will be smaller on a mobile phone than on a computer screen.", code: `<meta name="viewport" content="width=device-width, initial-scale=1.0">`, language: "html" },
    ],
  },

  "html/geolocation-api": {
    title: "HTML Geolocation API",
    intro: "The HTML Geolocation API is used to get the geographical position of a user. Since this can compromise privacy, the position is not available unless the user approves it.",
    sections: [
      { heading: "Using HTML Geolocation", body: "The getCurrentPosition() method is used to return the user's position.", code: `const x = document.getElementById("demo");\nfunction getLocation() {\n  if (navigator.geolocation) {\n    navigator.geolocation.getCurrentPosition(showPosition);\n  } else {\n    x.innerHTML = "Geolocation is not supported by this browser.";\n  }\n}\n\nfunction showPosition(position) {\n  x.innerHTML = "Latitude: " + position.coords.latitude +\n  "<br>Longitude: " + position.coords.longitude;\n}`, language: "javascript" },
      { heading: "Handling Errors and Rejections", body: "The second parameter of the getCurrentPosition() method is used to handle errors. It specifies a function to run if it fails to get the user's location:", code: `function showError(error) {\n  switch(error.code) {\n    case error.PERMISSION_DENIED:\n      x.innerHTML = "User denied the request for Geolocation.";\n      break;\n    case error.POSITION_UNAVAILABLE:\n      x.innerHTML = "Location information is unavailable.";\n      break;\n    case error.TIMEOUT:\n      x.innerHTML = "The request to get user location timed out.";\n      break;\n    case error.UNKNOWN_ERROR:\n      x.innerHTML = "An unknown error occurred.";\n      break;\n  }\n}`, language: "javascript" },
      { heading: "Location-specific Information", body: "A web page can provide location-specific information based on user location. Example: show a map with the user's position:", code: `function showPosition(position) {\n  let latlon = position.coords.latitude + "," + position.coords.longitude;\n\n  let img_url = "https://maps.googleapis.com/maps/api/staticmap?center=" +\n  latlon + "&zoom=14&size=400x300&sensor=false&key=YOUR_KEY";\n\n  document.getElementById("mapholder").innerHTML = "<img src='" + img_url + "'>";\n}`, language: "javascript" },
    ],
  },

  "html/web-storage-api": {
    title: "HTML Web Storage API",
    intro: "HTML web storage; better than cookies. With web storage, web applications can store data locally within the user's browser.",
    sections: [
      { heading: "What is HTML Web Storage?", body: "With web storage, web applications can store data locally within the user's browser. Before HTML5, application data had to be stored in cookies, included in every server request. Web storage is more secure, and large amounts of data can be stored locally, without affecting website performance.", note: "Web storage is per origin (per domain and protocol). All pages, from one origin, can store and access the same data." },
      { heading: "HTML Web Storage Objects", body: "HTML web storage provides two objects for storing data on the client:", list: ["window.localStorage - stores data with no expiration date", "window.sessionStorage - stores data for one session (data is lost when the browser tab is closed)"] },
      { heading: "The localStorage Object", body: "The localStorage object stores the data with no expiration date. The data will not be deleted when the browser is closed, and will be available the next day, week, or year.", code: `// Store\nlocalStorage.setItem("lastname", "Smith");\n\n// Retrieve\ndocument.getElementById("result").innerHTML = localStorage.getItem("lastname");\n\n// Remove\nlocalStorage.removeItem("lastname");\n\n// Check for localStorage support:\nif (typeof(Storage) !== "undefined") {\n  // Code for localStorage/sessionStorage.\n} else {\n  // No web storage Support.\n}`, language: "javascript" },
      { heading: "The sessionStorage Object", body: "The sessionStorage object is equal to the localStorage object, except that it stores the data for only one session. The data is deleted when the user closes the specific browser tab.", code: `// Count button clicks in session:\nif (sessionStorage.clickcount) {\n  sessionStorage.clickcount = Number(sessionStorage.clickcount) + 1;\n} else {\n  sessionStorage.clickcount = 1;\n}\ndocument.getElementById("result").innerHTML = "You have clicked the button " +\nsessionStorage.clickcount + " time(s) in this session.";`, language: "javascript" },
    ],
  },
};

export const extraCssContent: Record<string, TopicContent> = {
  "css/introduction": {
    title: "CSS Introduction",
    intro: "CSS is the language we use to style an HTML document. CSS describes how HTML elements should be displayed.",
    sections: [
      { heading: "What is CSS?", body: "CSS stands for Cascading Style Sheets. CSS describes how HTML elements are to be displayed on screen, paper, or in other media. CSS saves a lot of work. It can control the layout of multiple web pages all at once. External stylesheets are stored in CSS files." },
      { heading: "Why Use CSS?", body: "CSS is used to define styles for your web pages, including the design, layout and variations in display for different devices and screen sizes.", list: ["CSS saves time: Write CSS once and reuse across multiple HTML pages", "Pages load faster: CSS enables you to have HTML elements styling without attribute styles", "Easy maintenance: Global changes by changing one CSS file", "Superior styles to HTML: CSS has much wider array of attributes than HTML", "Multiple Device Compatibility: CSS provides methods to present webpage differently to different devices", "Global web standards: Now HTML attributes are being deprecated and CSS is being encouraged"] },
      { heading: "CSS Solved a Big Problem", body: "HTML was NEVER intended to contain tags for formatting a web page! HTML was created to describe the content of a web page. When tags like <font> and color attributes were added to early HTML specifications, they made large sites harder to maintain. A web standards consortium introduced CSS to separate style rules from page content." },
    ],
  },

  "css/how-to": {
    title: "How To Add CSS",
    intro: "When a browser reads a style sheet, it will format the HTML document according to the information in the style sheet. Three Ways to Insert CSS: External CSS, Internal CSS, Inline CSS.",
    sections: [
      { heading: "External CSS", body: "With an external style sheet, you can change the look of an entire website by changing just one file! Each HTML page must include a reference to the external style sheet file inside the <link> element, inside the head section.", code: `<!DOCTYPE html>\n<html>\n<head>\n<link rel="stylesheet" href="mystyle.css">\n</head>\n<body>\n\n<h1>This is a heading</h1>\n<p>This is a paragraph.</p>\n\n</body>\n</html>`, language: "html" },
      { heading: "Internal CSS", body: "An internal style sheet may be used if one single HTML page has a unique style. The internal style is defined inside the <style> element, inside the head section.", code: `<!DOCTYPE html>\n<html>\n<head>\n<style>\nbody {\n  background-color: linen;\n}\n\nh1 {\n  color: maroon;\n  margin-left: 40px;\n}\n</style>\n</head>\n<body>\n\n<h1>This is a heading</h1>\n<p>This is a paragraph.</p>\n\n</body>\n</html>`, language: "html" },
      { heading: "Inline CSS", body: "An inline style may be used to apply a unique style for a single element. To use inline styles, add the style attribute to the relevant element. The style attribute can contain any CSS property.", code: `<!DOCTYPE html>\n<html>\n<body>\n\n<h1 style="color:blue;text-align:center;">This is a heading</h1>\n<p style="color:red;">This is a paragraph.</p>\n\n</body>\n</html>`, language: "html" },
      { heading: "Cascading Order", body: "What style will be used when there is more than one style specified for an HTML element? All the styles in a page will 'cascade' into a new 'virtual' style sheet by the following rules, where number one has the highest priority:", list: ["1. Inline style (inside an HTML element)", "2. External and internal style sheets (in the head section)", "3. Browser default"] },
    ],
  },

  "css/specificity": {
    title: "CSS Specificity",
    intro: "If there are two or more CSS rules that point to the same element, the selector with the highest specificity value will 'win', and its style declaration will be applied to that HTML element.",
    sections: [
      { heading: "What is Specificity?", body: "If there are two or more CSS rules that point to the same element, the selector with the highest specificity value will 'win', and its style declaration will be applied to that HTML element. Think of specificity as a score/rank that determines which style declaration is ultimately applied to an element.", code: `/* Specificity = 0,0,0,1 (element) */\np {\n  color: red;\n}\n\n/* Specificity = 0,0,1,0 (class) */\n.test {\n  color: green;\n}\n\n/* Specificity = 0,1,0,0 (id) */\n#demo {\n  color: blue;\n}`, language: "css" },
      { heading: "Specificity Hierarchy", body: "Every CSS selector has its place in the specificity hierarchy. There are four categories which define the specificity level of a selector:", list: ["Inline styles - Example: <h1 style='color: pink;'> — Specificity: 1,0,0,0", "IDs - Example: #navbar — Specificity: 0,1,0,0", "Classes, pseudo-classes, attribute selectors - Example: .test, :hover, [href] — Specificity: 0,0,1,0", "Elements and pseudo-elements - Example: h1, ::before — Specificity: 0,0,0,1"] },
      { heading: "How to Calculate Specificity", body: "Start at 0, add 100 for each ID value, add 10 for each class value (or pseudo-class or attribute selector), add 1 for each element selector or pseudo-element.", table: { headers: ["Selector", "Specificity Value", "Calculation"], rows: [["p", "1", "1"], [".test", "10", "10"], ["p.test", "11", "1+10"], ["p#demo", "101", "1+100"], ["<p style='...'>", "1000", "1000"], ["#demo:hover", "110", "100+10"], [".nav .list li.active", "21", "10+10+1"]] } },
    ],
  },

  "css/overflow": {
    title: "CSS Overflow",
    intro: "The CSS overflow property controls what happens to content that is too big to fit into an area.",
    sections: [
      { heading: "CSS Overflow", body: "The overflow property specifies whether to clip the content or to add scrollbars when the content of an element is too big to fit in the specified area. The overflow property has the following values:", table: { headers: ["Value", "Description"], rows: [["visible", "Default. The overflow is not clipped. The content renders outside the element's box"], ["hidden", "The overflow is clipped, and the rest of the content will be invisible"], ["scroll", "The overflow is clipped, and a scrollbar is added to see the rest of the content"], ["auto", "Similar to scroll, but it adds scrollbars only when necessary"]] } },
      { heading: "overflow: visible", body: "By default, the overflow is visible, meaning that it is not clipped and it renders outside the element's box:", code: `div {\n  width: 200px;\n  height: 65px;\n  background-color: coral;\n  overflow: visible;\n}`, language: "css" },
      { heading: "overflow: hidden", body: "With the hidden value, the overflow is clipped, and the rest of the content is hidden:", code: `div {\n  overflow: hidden;\n}`, language: "css" },
      { heading: "overflow: scroll", body: "Setting the value to scroll, the overflow is clipped and a scrollbar is added to scroll inside the box. Note that this will add a scrollbar both horizontally and vertically (even if you do not need it):", code: `div {\n  overflow: scroll;\n}`, language: "css" },
      { heading: "overflow-x and overflow-y", body: "The overflow-x and overflow-y properties specify whether to change the overflow of content just horizontally or vertically (or both):", code: `div {\n  overflow-x: hidden; /* Hide horizontal scrollbar */\n  overflow-y: scroll; /* Add vertical scrollbar */\n}`, language: "css" },
    ],
  },

  "css/shadows": {
    title: "CSS Shadows",
    intro: "CSS allows adding shadows to elements and text.",
    sections: [
      { heading: "CSS box-shadow Property", body: "The CSS box-shadow property is used to apply one or more shadows to an element.", code: `/* offset-x | offset-y | blur-radius | spread-radius | color */\ndiv { box-shadow: 10px 10px 5px grey; }\n\n/* Multiple shadows: */\ndiv {\n  box-shadow: 5px 5px blue,\n              10px 10px red,\n              15px 15px green;\n}`, language: "css" },
      { heading: "CSS text-shadow Property", body: "The CSS text-shadow property applies shadow to text.", code: `/* text-shadow: h-shadow v-shadow blur-radius color */\nh1 { text-shadow: 2px 2px 4px #000000; }\n\n/* Multiple shadows: */\nh1 {\n  text-shadow: 1px 1px 2px black,\n               0 0 25px blue,\n               0 0 5px darkblue;\n}`, language: "css" },
      { heading: "Card with Shadow", body: "A common use of box-shadow is to create card-like elements:", code: `.card {\n  width: 300px;\n  padding: 20px;\n  background-color: white;\n  border-radius: 8px;\n  box-shadow: 0 4px 8px 0 rgba(0,0,0,0.2),\n              0 6px 20px 0 rgba(0,0,0,0.19);\n}`, language: "css" },
    ],
  },

  "css/pseudo-classes": {
    title: "CSS Pseudo-classes",
    intro: "A pseudo-class is used to define a special state of an element.",
    sections: [
      { heading: "What are Pseudo-classes?", body: "A pseudo-class is used to define a special state of an element. For example, it can be used to: Style an element when a user mouses over it, Style visited and unvisited links differently, Style an element when it gets focus." },
      { heading: "Syntax", body: "", code: `selector:pseudo-class {\n  property: value;\n}`, language: "css" },
      { heading: "Anchor Pseudo-classes", body: "Links can be displayed in different ways:", code: `/* unvisited link */\na:link { color: #FF0000; }\n\n/* visited link */\na:visited { color: #00FF00; }\n\n/* mouse over link */\na:hover { color: #FF00FF; }\n\n/* selected link */\na:active { color: #0000FF; }`, language: "css", note: "Note: a:hover MUST come after a:link and a:visited in the CSS definition in order to be effective! a:active MUST come after a:hover in the CSS definition in order to be effective! Pseudo-class names are not case-sensitive." },
      { heading: "The :first-child Pseudo-class", body: "The :first-child pseudo-class matches a specified element that is the first child of another element.", code: `/* Selects any <p> element that is the first child of its parent */\np:first-child { color: blue; }\n\n/* Selects any <i> element in the first <p> element */\np:first-child i { color: blue; }`, language: "css" },
      { heading: "Common Pseudo-classes", body: "", table: { headers: ["Selector", "Example", "Example description"], rows: [[":active", "a:active", "Selects the active link"], [":checked", "input:checked", "Selects every checked <input> element"], [":disabled", "input:disabled", "Selects every disabled <input> element"], [":empty", "p:empty", "Selects every <p> element that has no children"], [":enabled", "input:enabled", "Selects every enabled <input> element"], [":first-child", "p:first-child", "Selects every <p> elements that is the first child of its parent"], [":first-of-type", "p:first-of-type", "Selects every <p> element that is the first <p> element of its parent"], [":focus", "input:focus", "Selects the <input> element that has focus"], [":hover", "a:hover", "Selects links on mouse over"], [":last-child", "p:last-child", "Selects every <p> elements that is the last child of its parent"], [":link", "a:link", "Selects all unvisited links"], [":not(selector)", ":not(p)", "Selects every element that is not a <p> element"], [":nth-child(n)", "p:nth-child(2)", "Selects every <p> element that is the second child of its parent"], [":visited", "a:visited", "Selects all visited links"]] } },
    ],
  },

  "css/2d-transforms": {
    title: "CSS 2D Transforms",
    intro: "CSS transforms allow you to move, rotate, scale, and skew elements.",
    sections: [
      { heading: "CSS 2D Transforms", body: "CSS transforms allow you to move, rotate, scale, and skew elements. In this chapter you will learn about the following CSS property: transform.", code: `div {\n  transform: translate(50px, 100px);\n}\n\ndiv {\n  transform: rotate(20deg);\n}\n\ndiv {\n  transform: scale(2, 3);\n}\n\ndiv {\n  transform: skew(20deg, 10deg);\n}`, language: "css" },
      { heading: "The translate() Method", body: "The translate() method moves an element from its current position (according to the parameters given for the X-axis and the Y-axis).", code: `div {\n  transform: translate(50px, 100px);\n}`, language: "css" },
      { heading: "The rotate() Method", body: "The rotate() method rotates an element clockwise or counter-clockwise according to a given degree.", code: `div {\n  transform: rotate(20deg); /* clockwise */\n}\n\ndiv {\n  transform: rotate(-20deg); /* counter-clockwise */\n}`, language: "css" },
      { heading: "The scale() Method", body: "The scale() method increases or decreases the size of an element (according to the parameters given for the width and height).", code: `div {\n  transform: scale(2, 3); /* 2x wider, 3x taller */\n}\n\ndiv {\n  transform: scale(0.5, 0.5); /* half size */\n}`, language: "css" },
      { heading: "The matrix() Method", body: "The matrix() method combines all the 2D transform methods into one. The matrix() method take six parameters, containing mathematic functions, which allows you to rotate, scale, move (translate), and skew elements.", code: `div {\n  transform: matrix(1, -0.3, 0, 1, 0, 0);\n}`, language: "css" },
    ],
  },
};

export const extraSqlContent: Record<string, TopicContent> = {
  "sql/syntax": {
    title: "SQL Syntax",
    intro: "A database most often contains one or more tables. Each table is identified by a name. Tables contain records (rows) with data.",
    sections: [
      { heading: "Database Tables", body: "A database most often contains one or more tables. Each table is identified by a name (e.g. 'Customers' or 'Orders'). Tables contain records (rows) with data.", code: `-- Example Customers Table:\nCustomerID | CustomerName      | ContactName    | Country\n-----------|-------------------|----------------|--------\n1          | Alfreds Futterkiste | Maria Anders | Germany\n2          | Ana Trujillo     | Ana Trujillo   | Mexico\n3          | Antonio Moreno   | Antonio Moreno | Mexico`, language: "sql" },
      { heading: "SQL Statements", body: "Most of the actions you need to perform on a database are done with SQL statements. The following SQL statement selects all the records in the 'Customers' table:", code: `SELECT * FROM Customers;`, language: "sql" },
      { heading: "SQL Commands", body: "", table: { headers: ["Command", "Description"], rows: [["SELECT", "Extracts data from a database"], ["UPDATE", "Updates data in a database"], ["DELETE", "Deletes data from a database"], ["INSERT INTO", "Inserts new data into a database"], ["CREATE DATABASE", "Creates a new database"], ["ALTER DATABASE", "Modifies a database"], ["CREATE TABLE", "Creates a new table"], ["ALTER TABLE", "Modifies a table"], ["DROP TABLE", "Deletes a table"], ["CREATE INDEX", "Creates an index (search key)"], ["DROP INDEX", "Deletes an index"]] } },
      { heading: "SQL Case Insensitive", body: "SQL keywords are NOT case sensitive: select is the same as SELECT.", note: "Note: In this tutorial we use uppercase SQL keywords." },
      { heading: "SQL Semicolon?", body: "Some database systems require a semicolon at the end of each SQL statement. Semicolon is the standard way to separate each SQL statement in database systems that allow more than one SQL statement to be executed in the same call to the server." },
    ],
  },

  "sql/order-by": {
    title: "SQL ORDER BY Keyword",
    intro: "The ORDER BY keyword is used to sort the result-set in ascending or descending order.",
    sections: [
      { heading: "The SQL ORDER BY Keyword", body: "The ORDER BY keyword is used to sort the result-set in ascending or descending order. The ORDER BY keyword sorts the records in ascending order by default. To sort the records in descending order, use the DESC keyword.", code: `SELECT column1, column2, ...\nFROM table_name\nORDER BY column1, column2, ... ASC|DESC;\n\n-- Examples:\nSELECT * FROM Customers\nORDER BY Country;\n\nSELECT * FROM Customers\nORDER BY Country DESC;\n\n-- Order by multiple columns:\nSELECT * FROM Customers\nORDER BY Country, CustomerName;`, language: "sql" },
      { heading: "ORDER BY Several Columns", body: "The following SQL statement selects all customers from the 'Customers' table, sorted by the 'Country' and the 'CustomerName' column:", code: `SELECT * FROM Customers\nORDER BY Country ASC, CustomerName DESC;`, language: "sql" },
    ],
  },

  "sql/insert-into": {
    title: "SQL INSERT INTO Statement",
    intro: "The INSERT INTO statement is used to insert new records in a table.",
    sections: [
      { heading: "The SQL INSERT INTO Statement", body: "The INSERT INTO statement is used to insert new records in a table.", code: `-- Insert into specific columns:\nINSERT INTO table_name (column1, column2, column3, ...)\nVALUES (value1, value2, value3, ...);\n\n-- Insert into all columns:\nINSERT INTO table_name\nVALUES (value1, value2, value3, ...);`, language: "sql" },
      { heading: "INSERT INTO Example", body: "", code: `INSERT INTO Customers (CustomerName, ContactName, Address, City, PostalCode, Country)\nVALUES ('Cardinal', 'Tom B. Erichsen', 'Skagen 21', 'Stavanger', '4006', 'Norway');`, language: "sql" },
      { heading: "Insert Data Only in Specified Columns", body: "It is also possible to only insert data in specific columns. The following SQL statement will insert a new record, but only insert data in the 'CustomerName', 'City', and 'Country' columns (CustomerID will be updated automatically):", code: `INSERT INTO Customers (CustomerName, City, Country)\nVALUES ('Cardinal', 'Stavanger', 'Norway');`, language: "sql" },
      { heading: "Insert Multiple Rows", body: "It is also possible to insert multiple rows in one statement:", code: `INSERT INTO Customers (CustomerName, ContactName, Address, City, PostalCode, Country)\nVALUES\n('Cardinal', 'Tom B. Erichsen', 'Skagen 21', 'Stavanger', '4006', 'Norway'),\n('Greasy Burger', 'Per Olsen', 'Gateveien 15', 'Sandnes', '4306', 'Norway'),\n('Tasty Tee', 'Finn Egan', 'Streetroad 19B', 'Liverpool', 'L1 0AA', 'UK');`, language: "sql" },
    ],
  },

  "sql/like": {
    title: "SQL LIKE Operator",
    intro: "The LIKE operator is used in a WHERE clause to search for a specified pattern in a column.",
    sections: [
      { heading: "The SQL LIKE Operator", body: "The LIKE operator is used in a WHERE clause to search for a specified pattern in a column. There are two wildcards often used in conjunction with the LIKE operator: The percent sign % represents zero, one, or multiple characters. The underscore sign _ represents one, single character.", code: `SELECT column1, column2, ...\nFROM table_name\nWHERE columnN LIKE pattern;`, language: "sql" },
      { heading: "LIKE Syntax Examples", body: "", table: { headers: ["LIKE Operator", "Description"], rows: [["WHERE CustomerName LIKE 'a%'", "Finds any values that start with 'a'"], ["WHERE CustomerName LIKE '%a'", "Finds any values that end with 'a'"], ["WHERE CustomerName LIKE '%or%'", "Finds any values that have 'or' in any position"], ["WHERE CustomerName LIKE '_r%'", "Finds any values that have 'r' in the second position"], ["WHERE CustomerName LIKE 'a_%'", "Finds any values that start with 'a' and are at least 2 characters in length"], ["WHERE CustomerName LIKE 'a__%'", "Finds any values that start with 'a' and are at least 3 characters in length"], ["WHERE ContactName LIKE 'a%o'", "Finds any values that start with 'a' and ends with 'o'"]] } },
      { heading: "SQL LIKE Examples", body: "", code: `-- Customers starting with 'a':\nSELECT * FROM Customers\nWHERE CustomerName LIKE 'a%';\n\n-- Customers ending with 'a':\nSELECT * FROM Customers\nWHERE CustomerName LIKE '%a';\n\n-- Customers containing 'or':\nSELECT * FROM Customers\nWHERE CustomerName LIKE '%or%';`, language: "sql" },
    ],
  },
};

export const extraPythonContent: Record<string, TopicContent> = {
  "python/strings": {
    title: "Python Strings",
    intro: "Strings in python are surrounded by either single quotation marks, or double quotation marks.",
    sections: [
      { heading: "Python Strings", body: "Strings in python are surrounded by either single quotation marks, or double quotation marks. 'hello' is the same as \"hello\".", code: `print("Hello")\nprint('Hello')`, language: "python" },
      { heading: "Multiline Strings", body: "You can assign a multiline string to a variable by using three quotes:", code: `a = """Lorem ipsum dolor sit amet,\nconsectetur adipiscing elit,\nsed do eiusmod tempor incididunt\nut labore et dolore magna aliqua."""\nprint(a)`, language: "python" },
      { heading: "Strings are Arrays", body: "Like many other popular programming languages, strings in Python are arrays of bytes representing unicode characters. However, Python does not have a character data type, a single character is simply a string with a length of 1.", code: `a = "Hello, World!"\nprint(a[1])  # 'e'\n\n# Looping through string:\nfor x in "banana":\n  print(x)`, language: "python" },
      { heading: "String Methods", body: "", table: { headers: ["Method", "Description"], rows: [["capitalize()", "Converts the first character to upper case"], ["casefold()", "Converts string into lower case"], ["center()", "Returns a centered string"], ["count()", "Returns the number of times a specified value occurs in a string"], ["encode()", "Returns an encoded version of the string"], ["endswith()", "Returns true if the string ends with the specified value"], ["find()", "Searches the string for a specified value and returns the position"], ["format()", "Formats specified values in a string"], ["index()", "Searches the string for a specified value and returns the position"], ["isalpha()", "Returns True if all characters in the string are in the alphabet"], ["isdigit()", "Returns True if all characters in the string are digits"], ["islower()", "Returns True if all characters in the string are lower case"], ["isupper()", "Returns True if all characters in the string are upper case"], ["join()", "Converts the elements of an iterable into a string"], ["lower()", "Converts a string into lower case"], ["lstrip()", "Returns a left trim version of the string"], ["replace()", "Returns a string where a specified value is replaced with a specified value"], ["split()", "Splits the string at the specified separator, and returns a list"], ["strip()", "Returns a trimmed version of the string"], ["title()", "Converts the first character of each word to upper case"], ["upper()", "Converts a string into upper case"]] } },
    ],
  },

  "python/tuples": {
    title: "Python Tuples",
    intro: "Tuples are used to store multiple items in a single variable. A tuple is a collection which is ordered and unchangeable.",
    sections: [
      { heading: "Python Tuples", body: "Tuples are used to store multiple items in a single variable. A tuple is a collection which is ordered and unchangeable. Tuples are written with round brackets.", code: `thistuple = ("apple", "banana", "cherry")\nprint(thistuple)`, language: "python" },
      { heading: "Tuple vs List", body: "The main difference between tuples and lists is that we cannot change the elements of a tuple once it is assigned whereas we can change the elements of a list. Also, we use parentheses () to create tuples and square brackets [] to create lists.", note: "Tuples are immutable. You cannot add, remove, or change items once a tuple is created." },
      { heading: "Access Tuple Items", body: "You can access tuple items by referring to the index number, inside square brackets:", code: `thistuple = ("apple", "banana", "cherry")\nprint(thistuple[1])  # banana\n\n# Negative indexing:\nprint(thistuple[-1])  # cherry\n\n# Range of indexes:\nprint(thistuple[1:3])  # ('banana', 'cherry')`, language: "python" },
      { heading: "Unpacking a Tuple", body: "When we create a tuple, we normally assign values to it. This is called 'packing' a tuple. But, in Python, we are also allowed to extract the values back into variables. This is called 'unpacking':", code: `fruits = ("apple", "banana", "cherry")\n\n(green, yellow, red) = fruits\n\nprint(green)   # apple\nprint(yellow)  # banana\nprint(red)     # cherry`, language: "python" },
    ],
  },

  "python/sets": {
    title: "Python Sets",
    intro: "Sets are used to store multiple items in a single variable. A set is a collection which is unordered, unchangeable*, and unindexed.",
    sections: [
      { heading: "Python Sets", body: "Sets are used to store multiple items in a single variable. A set is a collection which is unordered, unchangeable*, and unindexed.", code: `thisset = {"apple", "banana", "cherry"}\nprint(thisset)`, language: "python", note: "Note: Sets are unordered, so you cannot be sure in which order the items will appear. *Set items are unchangeable, but you can remove items and add new items." },
      { heading: "Set Methods", body: "", table: { headers: ["Method", "Description"], rows: [["add()", "Adds an element to the set"], ["clear()", "Removes all the elements from the set"], ["copy()", "Returns a copy of the set"], ["difference()", "Returns a set containing the difference between two or more sets"], ["discard()", "Remove the specified item"], ["intersection()", "Returns a set, that is the intersection of two other sets"], ["issubset()", "Returns whether another set contains this set or not"], ["issuperset()", "Returns whether this set contains another set or not"], ["pop()", "Removes an element from the set"], ["remove()", "Removes the specified element"], ["union()", "Return a set containing the union of sets"], ["update()", "Update the set with the union of this set and others"]] } },
      { heading: "Join Sets", body: "There are several ways to join two or more sets in Python. You can use the union() or update() method that returns a new set containing all items from both sets, or the intersection() that keeps ONLY the duplicates, or the difference() method that keeps the items from the first set that are not in the other set:", code: `set1 = {"a", "b" , "c"}\nset2 = {1, 2, 3}\n\n# Union (all items):\nset3 = set1.union(set2)\n\n# Intersection (only duplicates):\nset4 = set1.intersection(set2)\n\n# Difference:\nset5 = set1.difference(set2)`, language: "python" },
    ],
  },

  "python/operators": {
    title: "Python Operators",
    intro: "Operators are used to perform operations on variables and values.",
    sections: [
      { heading: "Python Operators", body: "Python divides the operators in the following groups:", list: ["Arithmetic operators", "Assignment operators", "Comparison operators", "Logical operators", "Identity operators", "Membership operators", "Bitwise operators"] },
      { heading: "Python Arithmetic Operators", body: "", table: { headers: ["Operator", "Name", "Example"], rows: [["+", "Addition", "x + y"], ["-", "Subtraction", "x - y"], ["*", "Multiplication", "x * y"], ["/", "Division", "x / y"], ["%", "Modulus", "x % y"], ["**", "Exponentiation", "x ** y"], ["//", "Floor division", "x // y"]] } },
      { heading: "Python Comparison Operators", body: "", table: { headers: ["Operator", "Name", "Example"], rows: [["==", "Equal", "x == y"], ["!=", "Not equal", "x != y"], [">", "Greater than", "x > y"], ["<", "Less than", "x < y"], [">=", "Greater than or equal to", "x >= y"], ["<=", "Less than or equal to", "x <= y"]] } },
      { heading: "Python Logical Operators", body: "", table: { headers: ["Operator", "Description", "Example"], rows: [["and", "Returns True if both statements are true", "x < 5 and x < 10"], ["or", "Returns True if one of the statements is true", "x < 5 or x < 4"], ["not", "Reverse the result, returns False if the result is true", "not(x < 5 and x < 10)"]] } },
    ],
  },

  "python/inheritance": {
    title: "Python Inheritance",
    intro: "Inheritance allows us to define a class that inherits all the methods and properties from another class.",
    sections: [
      { heading: "Python Inheritance", body: "Inheritance allows us to define a class that inherits all the methods and properties from another class. Parent class is the class being inherited from, also called base class. Child class is the class that inherits from another class, also called derived class.", code: `class Person:\n  def __init__(self, fname, lname):\n    self.firstname = fname\n    self.lastname = lname\n\n  def printname(self):\n    print(self.firstname, self.lastname)\n\n# Use the Person class to create an object, and then execute the printname method:\nx = Person("John", "Doe")\nx.printname()`, language: "python" },
      { heading: "Create a Child Class", body: "To create a class that inherits the functionality from another class, send the parent class as a parameter when creating the child class:", code: `class Student(Person):\n  pass\n\n# Use the Student class to create an object:\nx = Student("Mike", "Olsen")\nx.printname()`, language: "python" },
      { heading: "Add the __init__() Function", body: "When you add the __init__() function, the child class will no longer inherit the parent's __init__() function. Note: The child's __init__() function overrides the inheritance of the parent's __init__() function.", code: `class Student(Person):\n  def __init__(self, fname, lname):\n    Person.__init__(self, fname, lname)\n    # Or use super():\n    # super().__init__(fname, lname)`, language: "python" },
      { heading: "Add Properties and Methods", body: "Add a property called graduationyear to the Student class:", code: `class Student(Person):\n  def __init__(self, fname, lname, year):\n    super().__init__(fname, lname)\n    self.graduationyear = year\n\n  def welcome(self):\n    print("Welcome", self.firstname, self.lastname, "to the class of", self.graduationyear)\n\nx = Student("Mike", "Olsen", 2019)\nx.welcome()`, language: "python" },
    ],
  },
};

export const extraJsContent: Record<string, TopicContent> = {
  "javascript/scope": {
    title: "JavaScript Scope",
    intro: "Scope determines the accessibility (visibility) of variables. JavaScript has 3 types of scope: Block scope, Function scope, Global scope.",
    sections: [
      { heading: "Block Scope", body: "Before ES6 (2015), JavaScript had only Global Scope and Function Scope. ES6 introduced two important new JavaScript keywords: let and const. These two keywords provide Block Scope in JavaScript. Variables declared inside a { } block cannot be accessed from outside the block:", code: `{\n  let x = 2;\n}\n// x can NOT be used here\n\n// var is NOT block scoped:\n{\n  var x = 2;\n}\n// x CAN be used here`, language: "javascript" },
      { heading: "Function Scope", body: "JavaScript has function scope: Each function creates a new scope. Variables defined inside a function are not accessible (visible) from outside the function. Variables declared with var, let and const are quite similar when declared inside a function. They all have Function Scope:", code: `function myFunction() {\n  var carName = "Volvo";   // Function Scope\n}\n// carName is not accessible here`, language: "javascript" },
      { heading: "Global Scope", body: "Variables declared Globally (outside any function) have Global Scope. Global variables can be accessed from anywhere in a JavaScript program.", code: `let carName = "Volvo";\n// code here can use carName\n\nfunction myFunction() {\n// code here can also use carName\n}`, language: "javascript" },
      { heading: "Automatically Global", body: "If you assign a value to a variable that has not been declared, it will automatically become a GLOBAL variable.", code: `myFunction();\n\n// code here can use carName\n\nfunction myFunction() {\n  carName = "Volvo";  // NOT declared with var/let/const\n}`, language: "javascript", warning: "Do NOT create global variables unless you intend to. Your global variables (or functions) can overwrite window variables (or functions). Any function, including the window object, can overwrite your global variables and functions." },
    ],
  },

  "javascript/operators": {
    title: "JavaScript Operators",
    intro: "Javascript operators are used to perform different types of mathematical and logical computations.",
    sections: [
      { heading: "JavaScript Arithmetic Operators", body: "Arithmetic operators perform arithmetic on numbers (literals or variables):", table: { headers: ["Operator", "Description"], rows: [["+", "Addition"], ["-", "Subtraction"], ["*", "Multiplication"], ["**", "Exponentiation (ES2016)"], ["/", "Division"], ["%", "Modulus (Division Remainder)"], ["++", "Increment"], ["--", "Decrement"]] } },
      { heading: "JavaScript Assignment Operators", body: "Assignment operators assign values to JavaScript variables.", table: { headers: ["Operator", "Example", "Same As"], rows: [["=", "x = y", "x = y"], ["+=", "x += y", "x = x + y"], ["-=", "x -= y", "x = x - y"], ["*=", "x *= y", "x = x * y"], ["/=", "x /= y", "x = x / y"], ["%=", "x %= y", "x = x % y"], ["**=", "x **= y", "x = x ** y"]] } },
      { heading: "JavaScript Comparison Operators", body: "", table: { headers: ["Operator", "Description"], rows: [["==", "equal to"], ["===", "equal value and equal type"], ["!=", "not equal"], ["!==", "not equal value or not equal type"], [">", "greater than"], ["<", "less than"], [">=", "greater than or equal to"], ["<=", "less than or equal to"], ["?", "ternary operator"]] } },
      { heading: "JavaScript Logical Operators", body: "", table: { headers: ["Operator", "Description"], rows: [["&&", "logical and"], ["||", "logical or"], ["!", "logical not"]] } },
      { heading: "JavaScript Type Operators", body: "", table: { headers: ["Operator", "Description"], rows: [["typeof", "Returns the type of a variable"], ["instanceof", "Returns true if an object is an instance of an object type"]] } },
    ],
  },

  "javascript/maps": {
    title: "JavaScript Maps",
    intro: "A Map holds key-value pairs where the keys can be any datatype. A Map remembers the original insertion order of the keys.",
    sections: [
      { heading: "How to Create a Map", body: "You can create a JavaScript Map by: Passing an Array to new Map(), Create a Map and use Map.set().", code: `// Create a Map:\nconst fruits = new Map([\n  ["apples", 500],\n  ["bananas", 300],\n  ["oranges", 200]\n]);\n\n// Using set():\nconst fruits2 = new Map();\nfruits2.set("apples", 500);\nfruits2.set("bananas", 300);\nfruits2.set("oranges", 200);`, language: "javascript" },
      { heading: "Map Methods", body: "", table: { headers: ["Method", "Description"], rows: [["new Map()", "Creates a new Map object"], ["set()", "Sets the value for a key in a Map"], ["get()", "Gets the value for a key in a Map"], ["clear()", "Removes all the elements from a Map"], ["delete()", "Removes a Map element specified by a key"], ["has()", "Returns true if a key exists in a Map"], ["forEach()", "Invokes a callback for each key/value pair in a Map"], ["entries()", "Returns an iterator object with the [key, value] pairs in a Map"], ["keys()", "Returns an iterator object with the keys in a Map"], ["values()", "Returns an iterator object with the values in a Map"], ["size", "Returns the number of Map elements"]] } },
      { heading: "Maps vs Objects", body: "", table: { headers: ["", "Object", "Map"], rows: [["Iterable", "Not directly iterable", "Directly iterable"], ["Size", "Do not have a size property", "Have a size property"], ["Key Types", "Keys must be Strings (or Symbols)", "Keys can be any datatype"], ["Key Order", "Keys are not well ordered", "Keys are ordered by insertion"], ["Defaults", "Have default keys", "Do not have default keys"]] } },
    ],
  },

  "javascript/sets": {
    title: "JavaScript Sets",
    intro: "A JavaScript Set is a collection of unique values. Each value can only occur once in a Set.",
    sections: [
      { heading: "How to Create a Set", body: "You can create a JavaScript Set by: Passing an Array to new Set(), Create a Set and use add() to add values.", code: `// Create a Set:\nconst letters = new Set(["a", "b", "c"]);\n\n// Create a Set and add values:\nconst letters2 = new Set();\nletters2.add("a");\nletters2.add("b");\nletters2.add("c");\n\n// Note: duplicates are ignored:\nconst letters3 = new Set(["a", "b", "c", "a", "b"]);\nconsole.log(letters3.size); // 3`, language: "javascript" },
      { heading: "Set Methods", body: "", table: { headers: ["Method", "Description"], rows: [["new Set()", "Creates a new Set"], ["add()", "Adds a new element to the Set"], ["delete()", "Removes an element from a Set"], ["has()", "Returns true if a value exists"], ["clear()", "Removes all elements from a Set"], ["forEach()", "Invokes a callback for each element"], ["values()", "Returns an Iterator with all the values in a Set"], ["keys()", "Same as values()"], ["entries()", "Returns an Iterator with the [value,value] pairs from a Set"], ["size", "Returns the element count"]] } },
    ],
  },

  "javascript/html-dom": {
    title: "JavaScript HTML DOM",
    intro: "With the HTML DOM, JavaScript can access and change all the elements of an HTML document.",
    sections: [
      { heading: "The HTML DOM (Document Object Model)", body: "When a web page is loaded, the browser creates a Document Object Model of the page. The HTML DOM model is constructed as a tree of Objects. With the object model, JavaScript gets all the power it needs to create dynamic HTML:", list: ["JavaScript can change all the HTML elements in the page", "JavaScript can change all the HTML attributes in the page", "JavaScript can change all the CSS styles in the page", "JavaScript can remove existing HTML elements and attributes", "JavaScript can add new HTML elements and attributes", "JavaScript can react to all existing HTML events in the page", "JavaScript can create new HTML events in the page"] },
      { heading: "Finding HTML Elements", body: "When you want to access HTML elements with JavaScript, you have to find the elements first. There are a couple of ways to do this:", code: `// By id:\nconst element = document.getElementById("intro");\n\n// By tag name:\nconst elements = document.getElementsByTagName("p");\n\n// By class name:\nconst elements2 = document.getElementsByClassName("intro");\n\n// By CSS selector:\nconst elements3 = document.querySelectorAll("p.intro");\n\n// By HTML object collections:\nconst x = document.forms["frm1"];`, language: "javascript" },
      { heading: "Changing HTML Elements", body: "", code: `// Change HTML content:\ndocument.getElementById(id).innerHTML = new HTML;\n\n// Change the value of an attribute:\ndocument.getElementById(id).attribute = new value;\n\n// Change the style of an HTML element:\ndocument.getElementById(id).style.property = new style;\n\n// Real examples:\ndocument.getElementById("p1").innerHTML = "New text!";\ndocument.getElementById("myImage").src = "landscape.jpg";\ndocument.getElementById("p2").style.color = "blue";`, language: "javascript" },
      { heading: "Adding and Deleting Elements", body: "", code: `// Create new element:\nconst para = document.createElement("p");\nconst node = document.createTextNode("This is new.");\npara.appendChild(node);\nconst element = document.getElementById("div1");\nelement.appendChild(para);\n\n// Remove existing element:\nconst parent = document.getElementById("div1");\nconst child = document.getElementById("p1");\nparent.removeChild(child);\n\n// Replace element:\nparent.replaceChild(newNode, oldNode);`, language: "javascript" },
    ],
  },
};

export const extraJavaContent: Record<string, TopicContent> = {
  "java/variables": {
    title: "Java Variables",
    intro: "Variables are containers for storing data values.",
    sections: [
      { heading: "Java Variables", body: "In Java, there are different types of variables, for example:", list: ["String - stores text, such as \"Hello\". String values are surrounded by double quotes", "int - stores integers (whole numbers), without decimals, such as 123 or -123", "float - stores floating point numbers, with decimals, such as 19.99 or -19.99", "char - stores single characters, such as 'a' or 'B'. Char values are surrounded by single quotes", "boolean - stores values with two states: true or false"] },
      { heading: "Declaring Variables", body: "To create a variable, you must specify the type and assign it a value:", code: `String name = "John";\nSystem.out.println(name);  // John\n\nint myNum = 15;\nSystem.out.println(myNum);  // 15\n\n// Declare without value, assign later:\nint myNum2;\nmyNum2 = 15;`, language: "java" },
      { heading: "Final Variables", body: "If you don't want others (or yourself) to overwrite existing values, use the final keyword (this will declare the variable as 'final' or 'constant', which means unchangeable and read-only):", code: `final int myNum = 15;\nmyNum = 20; // will generate an error: cannot assign a value to a final variable`, language: "java" },
      { heading: "Other Types", body: "", code: `int myNum = 5;\ndouble myDoubleNum = 5.99D;\nchar myLetter = 'D';\nboolean myBool = true;\nString myText = "Hello";`, language: "java" },
    ],
  },

  "java/strings": {
    title: "Java Strings",
    intro: "Strings are used for storing text. A String variable contains a collection of characters surrounded by double quotes.",
    sections: [
      { heading: "Java Strings", body: "The String type is so much used and integrated in Java, that some call it 'the special ninth type'. A String in Java is actually a non-primitive data type, because it refers to an object.", code: `String greeting = "Hello";\nSystem.out.println(greeting.length());  // 5\nSystem.out.println(greeting.toUpperCase());  // HELLO\nSystem.out.println(greeting.toLowerCase());  // hello\nSystem.out.println(greeting.indexOf("l"));  // 2`, language: "java" },
      { heading: "String Concatenation", body: "The + operator can be used between strings to combine them. This is called concatenation:", code: `String firstName = "John";\nString lastName = "Doe";\nSystem.out.println(firstName + " " + lastName);\n\n// Or use concat():\nSystem.out.println(firstName.concat(lastName));`, language: "java" },
      { heading: "Special Characters", body: "Because strings must be written within quotes, Java will misunderstand this string, and generate an error. The solution to avoid this problem, is to use the backslash escape character.", code: `// Escape characters:\nString txt1 = "We are the so-called \\"Vikings\\" from the north.";\nString txt2 = "It\\'s alright.";\nString txt3 = "The character \\\\ is called backslash.";\n\n// Escape sequences:\n// \\n  = New Line\n// \\t  = Tab\n// \\b  = Backspace\n// \\r  = Carriage Return`, language: "java" },
    ],
  },

  "java/interface": {
    title: "Java Interface",
    intro: "An interface is a completely 'abstract class' that is used to group related methods with empty bodies.",
    sections: [
      { heading: "Java Interface", body: "An interface is a completely 'abstract class' that is used to group related methods with empty bodies:", code: `// interface\ninterface Animal {\n  public void animalSound(); // interface method (does not have a body)\n  public void run(); // interface method (does not have a body)\n}`, language: "java" },
      { heading: "Implement an Interface", body: "To access the interface methods, the interface must be 'implemented' (kinda like inherited) by another class with the implements keyword (instead of extends). The body of the interface method is provided by the 'implement' class:", code: `// Interface:\ninterface Animal {\n  public void animalSound();\n  public void sleep();\n}\n\n// Pig 'implements' the Animal interface:\nclass Pig implements Animal {\n  public void animalSound() {\n    System.out.println(\"The pig says: wee wee\");\n  }\n  public void sleep() {\n    System.out.println(\"Zzz\");\n  }\n}\n\nclass Main {\n  public static void main(String[] args) {\n    Pig myPig = new Pig();\n    myPig.animalSound();\n    myPig.sleep();\n  }\n}`, language: "java" },
      { heading: "Notes on Interfaces", body: "", list: ["Like abstract classes, interfaces cannot be used to create objects", "Interface methods do not have a body - the body is provided by the 'implement' class", "On implementation of an interface, you must override all of its methods", "Interface methods are by default abstract and public", "Interface attributes are by default public, static and final", "An interface cannot contain a constructor (as it cannot be used to create objects)"] },
      { heading: "Why And When To Use Interfaces?", body: "1) To achieve security - hide certain details and only show the important details of an object (interface). 2) Java does not support 'multiple inheritance' (a class can only inherit from one superclass). However, it can be achieved with interfaces, because the class can implement multiple interfaces.", code: `interface FirstInterface {\n  public void myMethod();\n}\n\ninterface SecondInterface {\n  public void myOtherMethod();\n}\n\n// DemoClass 'implements' FirstInterface and SecondInterface:\nclass DemoClass implements FirstInterface, SecondInterface {\n  public void myMethod() {\n    System.out.println(\"Some text..\");\n  }\n  public void myOtherMethod() {\n    System.out.println(\"Some other text...\");\n  }\n}`, language: "java" },
    ],
  },
};
