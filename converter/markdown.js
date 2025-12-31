var parseHeadline = function (str) {
  var headlineRegExp = /^(\#{1,6})([^\#\n]+)$/m;
  var stra = [];
  while ((stra = headlineRegExp.exec(str)) !== null) {
    count = stra[1].length;
    str = str.replace(stra[0], '<h' + count + '>' + stra[2] + '</h' + count + '>' + '\n');
  }
  return str;
}

var parseLink = function(str) {
  var linkRegExp = /\[([^\[]+)\]\(([^\)]+)\)/;
  var stra = [];
  while ((stra = linkRegExp.exec(str)) !== null) {
    str = str.replace(stra[0], '<a ' + 'href="' + stra[2] + '">' + stra[1] + '</a>');
  }
  return str;
}


var markdown = {
 parse: function (str, strict) {
  'use strict';
  str = parseHeadline(str);
  str = parseLink(str);
  return str;
 }
};

module.exports = markdown;
