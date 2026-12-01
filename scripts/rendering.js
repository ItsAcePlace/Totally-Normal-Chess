const aWPawn = 12
const bWPawn = 22
const cWPawn = 32
const dWPawn = 42
const eWPawn = 52
const fWPawn = 62
const gWPawn = 72
const hWPawn = 82
const aWRook = 11
const bWKnight = 21
const cWBishop = 31
const dWQueen = 41
const eWKing = 51
const fWBishop = 61
const gWKnight = 71
const hWRook = 81
const aBPawn = 17
const bBPawn = 27
const cBPawn = 37
const dBPawn = 47
const eBPawn = 57
const fBPawn = 67
const gBPawn = 77
const hBPawn = 87
const aBRook = 18
const bBKnight = 28
const cBBishop = 38
const dBQueen = 48
const eBKing = 58
const fBBishop = 68
const gBKnight = 78
const hBRook = 88

function updateMap() {
  var tile = 11
  while (tile <= 88) {
    if (tile == aWPawn) {
      document.getElementById(tile).innerHTML = `<img src="pieces/wp.png" width="100" height="100" class="square"></img>`
      console.log(aWPawn)
    }
      else if (tile == bWPawn) {
      document.getElementById(tile).innerHTML = `<img src="../pieces/wp.png" width="100" height="100" class="square"></img>`
      console.log(bWPawn)
    }
      else if (tile == cWPawn) {
      document.getElementById(tile).innerHTML = `<img src="../pieces/wp.png" width="100" height="100" class="square"></img>`
      console.log(cWPawn)
    } 
      else if (tile == dWPawn) {
      document.getElementById(tile).innerHTML = `<img src="../pieces/wp.png" width="100" height="100" class="square"></img>`
      console.log(dWPawn)
    }
      else if (tile == eWPawn) {
      document.getElementById(tile).innerHTML = `<img src="../pieces/wp.png" width="100" height="100" class="square"></img>`
      console.log(eWPawn)
    }
    else if (tile == fWPawn) {
      document.getElementById(tile).innerHTML = `<img src="../pieces/wp.png" width="100" height="100" class="square"></img>`
      console.log(fWPawn)
    }
    else if (tile == gWPawn) {
      document.getElementById(tile).innerHTML = `<img src="../pieces/wp.png" width="100" height="100" class="square"></img>`
      console.log(gWPawn)
    }
    else if (tile == hWPawn) {
      document.getElementById(tile).innerHTML = `<img src="../pieces/wp.png" width="100" height="100" class="square"></img>`
      console.log(hWPawn)
    }
    else if (tile == aWRook) {
      document.getElementById(tile).innerHTML = `<img src="../pieces/wr.png" width="100" height="100" class="square"></img>`
      console.log(aWRook)
    }
    else if (tile == bWKnight) {
      document.getElementById(tile).innerHTML = `<img src="../pieces/wk.png" width="100" height="100" class="square"></img>`
      console.log(bWKnight)
    }
    else if (tile == cWBishop) {
      document.getElementById(tile).innerHTML = `<img src="../pieces/wb.png" width="100" height="100" class="square"></img>`
      console.log(cWBishop)
    }
    else if (tile == dWQueen) {
      document.getElementById(tile).innerHTML = `<img src="../pieces/wq.png" width="100" height="100" class="square"></img>`
      console.log(dWQueen)
    }
    else if (tile == eWKing) {
      document.getElementById(tile).innerHTML = `<img src="../pieces/wk.png" width="100" height="100" class="square"></img>`
      console.log(eWKing)
    }
    else if (tile == fWBishop) {
      document.getElementById(tile).innerHTML = `<img src="../pieces/wb.png" width="100" height="100" class="square"></img>`
      console.log(fWBishop)
    }
    else if (tile == gWKnight) {
      document.getElementById(tile).innerHTML = `<img src="../pieces/wk.png" width="100" height="100" class="square"></img>`
      console.log(gWKnight)
    }
    else if (tile == hWRook) {
      document.getElementById(tile).innerHTML = `<img src="../pieces/wr.png" width="100" height="100" class="square"></img>`
      console.log(hWRook)
    }
    else if (tile == aBPawn) {
      document.getElementById(tile).innerHTML = `<img src="../pieces/bp.png" width="100" height="100" class="square"></img>`
      console.log(aBPawn)
    }
      else if (tile == bBPawn) {
      document.getElementById(tile).innerHTML = `<img src="../pieces/bp.png" width="100" height="100" class="square"></img>`
      console.log(bBPawn)
    }
      else if (tile == cBPawn) {
      document.getElementById(tile).innerHTML = `<img src="../pieces/bp.png" width="100" height="100" class="square"></img>`
      console.log(cBPawn)
    } 
      else if (tile == dBPawn) {
      document.getElementById(tile).innerHTML = `<img src="../pieces/bp.png" width="100" height="100" class="square"></img>`
      console.log(dBPawn)
    }
      else if (tile == eBPawn) {
      document.getElementById(tile).innerHTML = `<img src="../pieces/bp.png" width="100" height="100" class="square"></img>`
      console.log(eBPawn)
    }
    else if (tile == fBPawn) {
      document.getElementById(tile).innerHTML = `<img src="../pieces/bp.png" width="100" height="100" class="square"></img>`
      console.log(fBPawn)
    }
    else if (tile == gBPawn) {
      document.getElementById(tile).innerHTML = `<img src="../pieces/bp.png" width="100" height="100" class="square"></img>`
      console.log(gBPawn)
    }
    else if (tile == hBPawn) {
      document.getElementById(tile).innerHTML = `<img src="../pieces/bp.png" width="100" height="100" class="square"></img>`
      console.log(hBPawn)
    }
    else if (tile == aBRook) {
      document.getElementById(tile).innerHTML = `<img src="../pieces/br.png" width="100" height="100" class="square"></img>`
      console.log(aBRook)
    }
    else if (tile == bBKnight) {
      document.getElementById(tile).innerHTML = `<img src="../pieces/bk.png" width="100" height="100" class="square"></img>`
      console.log(bBKnight)
    }
    else if (tile == cBBishop) {
      document.getElementById(tile).innerHTML = `<img src="../pieces/bb.png" width="100" height="100" class="square"></img>`
      console.log(cBBishop)
    }
    else if (tile == dBQueen) {
      document.getElementById(tile).innerHTML = `<img src="../pieces/bq.png" width="100" height="100" class="square"></img>`
      console.log(dBQueen)
    }
    else if (tile == eBKing) {
      document.getElementById(tile).innerHTML = `<img src="../pieces/bk.png" width="100" height="100" class="square"></img>`
      console.log(eBKing)
    }
    else if (tile == fBBishop) {
      document.getElementById(tile).innerHTML = `<img src="../pieces/bb.png" width="100" height="100" class="square"></img>`
      console.log(fBBishop)
    }
    else if (tile == gBKnight) {
      document.getElementById(tile).innerHTML = `<img src="../pieces/bk.png" width="100" height="100" class="square"></img>`
      console.log(gBKnight)
    }
    else if (tile == hBRook) {
      document.getElementById(tile).innerHTML = `<img src="../pieces/br.png" width="100" height="100" class="square"></img>`
      console.log(hBRook)
    }
    else {
      document.getElementById(tile).innerHTML = `<img src="../pieces/empty.png" width="100" height="100" class="square"></img>`
      console.log(tile)
    }
    if (tile == 18 || tile == 28 || tile == 38 || tile == 48 || tile == 58 || tile == 68 || tile == 78) {
      tile += 3
    }
    else {
      tile += 1
    }
    console.log(tile)
  }
}
updateMap()