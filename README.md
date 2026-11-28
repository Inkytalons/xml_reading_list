Gothos' Reading List
====================
This is projects simulates a reading list whose contents are sourced from an XML file by utilising the JavaScript DOMParser. Each `<book>` tag is read through, extracting the contents of the `<title>` and `<author>` tags and displaying them on the webpage with the help of JavaScript's Document object.

# How To Use
Open the HTML file with your favourite code editor and launch a live server. This will display the webpage with the contents of the XML page being displayed. You can add as many books as you want by simply following this format:

```
<book id="b[number]" genre="[genre]">
		<title>Your title here</title>
		<author>Your author here</author>
		<status>[Read/Unread]</status>
		<hot>[0 if the book is not popular, 1 if it is]</hot>
</book>
```
New additions must be added **within** the `<bookshelf>` tag and not outside it.

# Planned Improvements
* Filtering by popularity