window.onload = loadXML;

async function loadXML() {
    try {
        const response = await fetch('bookshelf.xml');
        const xmlString = await response.text();
        const parser = new DOMParser();
        const xmlDoc = parser.parseFromString(xmlString, 'text/xml');

        /*
        let xpath = "//p[@id='hot']";
        let element = document.evaluate(xpath, document, null, XPathResult.FIRST_ORDERED_NODE_TYPE, null);
        console.log(element);
        */
        const authors = xmlDoc.getElementsByTagName('author');
        const books = xmlDoc.getElementsByTagName('title');
        
        for (let i=0; i < xmlDoc.getElementsByTagName('title').length; i++){
            document.getElementById("list").innerHTML += `<span class="titles">${books[i].textContent} by ${authors[i].textContent} </span>`
        }
    } catch (error) {
        console.error('Error loading XML:', error);
    }
}



//previous attempts
/* 
function showResult(xml) {
    var txt = "";
    let path = "//song[@id='0']";
    if (xml.evaluate) {
        let nodes = xml.evaluate(path, xml, null, XPathResult.ORDERED_NODE_ITERATOR_TYPE, null);
        console.log(nodes);
        let result = nodes.iterateNext();
        console.log(result);
        while (result) {
            txt += result.childNodes[1].childNodes[0].nodeValue + "<br>";
            result = nodes.iterateNext();
        }
    }
    console.log(txt);
}
 */
/* let xhttp = new XMLHttpRequest();
xhttp.onreadystatechange = function () {
    if (this.readyState == 4 && this.status == 200) {
        showResult(xhttp.responseXML);
    }
};
xhttp.open("GET", "cool_songs.xml", true);
xhttp.send(); */

//loadXML();



/*
var xmlDoc = new ActivateXObject("Microsoft.XMLDOM");
function loadXML(xmlFile) {
    xmlDoc.async="false";
    xmlDoc.onreadystatechange=verify;
    xmlDoc.load(xmlFile);
    xmlObj=xmlDoc.documentElement;
}

function verify() {
    if (xmlDoc.readyState != 4) {
        return false;
    }
}

loadXML('expleML.xml');

alert(xmlObj.xml);
*/