     let boxs = document.querySelectorAll(".box");
      boxs.forEach(function(box){
          box.onclick = function () {
            if(box.innerHTML!==""){
                return;
            }
            if(turnX){
                      box.innerHTML = "X";
turnX=false;

            }
 else{

 }     };
      });
let turnX = true;

boxes.forEach(function(box) {
  box.onclick = function() {

    if (box.innerHTML !== "") {
      return; // Don't allow clicking the same box twice
    }

    if (turnX) {
      box.innerHTML = "X";
      turnX = false;
    } else {
      box.innerHTML = "O";
      turnX = true;
    }

  };
});