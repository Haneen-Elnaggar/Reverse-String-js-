var reverseString = function(s) {
    var first = 0
    var last = (s.length-1)
    var temp=""
    while(last > first){
      temp = s[first]
      s[first] = s[last]
      s[last] = temp

      --last
      ++first             

    }
    return s
};
