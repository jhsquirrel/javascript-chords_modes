/*
W = 1200
H = 350
STRINGY = 50
CURRSTRINGY = STRINGY
STRINGX = 100
CURRSTRINGX = STRINGX
*/
// draw strings
function drawStrings(STRINGY, CURRSTRINGY) {
    for (let i = 0; i < 6; i++) {
        ctx.lineWidth = 3;
        // Define a new path
        ctx.beginPath();
	ctx.fillStyle = "black";
        ctx.strokeStyle = "black";
        // Set a start-point
        ctx.moveTo(0, CURRSTRINGY);
        // Set an end-point
        ctx.lineTo(W, CURRSTRINGY);
        // Stroke it (Do the Drawing)
        ctx.stroke();
        CURRSTRINGY += STRINGY;
    }
}

// draw nut
function drawNut(STRINGY, H) {
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.fillStyle = "black";
    ctx.strokeStyle = "black";
    ctx.moveTo(4, STRINGY); //0);
    ctx.lineTo(4, H - STRINGY); //H);
    ctx.stroke();
}

// draw frets
function drawFrets(CURRSTRINGX, STRINGX, STRINGY, H) {
    for (let i = 0; i < 12; i++) {
        ctx.lineWidth = 5;
        // Define a new path
        ctx.beginPath();
	ctx.fillStyle = "black";
        ctx.strokeStyle = "black";
        // Set a start-point
        ctx.moveTo(CURRSTRINGX, STRINGY); //0);
        // Set an end-point
        ctx.lineTo(CURRSTRINGX, H - STRINGY); //H);
        // Stroke it (Do the Drawing)
        ctx.stroke();
        CURRSTRINGX += STRINGX;
    }
}

// draw single fret marker
function drawSingleFretMarker(STRINGX, STRINGY, FRETNO) {
    ctx.beginPath();
    ctx.fillStyle = "black";
    ctx.strokeStyle = "black";
    x = FRETNO * STRINGX - (STRINGX / 2);
    y = 3 * STRINGY + (STRINGY / 2);
    r = 10
    ctx.arc(x, y, r, 0, 2 * Math.PI);
    ctx.fill();
    ctx.stroke();
}

function drawDoubleFretMarker(STRINGX, STRINGY, FRETNO) {
    ctx.beginPath();
    ctx.fillStyle = "black";
    ctx.strokeSytle = "black";
    x = FRETNO * STRINGX - (STRINGX / 2);
    y = 3 * STRINGY - (STRINGY / 2);
    r = 10
    ctx.arc(x, y, r, 0, 2 * Math.PI);
    ctx.fill();
    ctx.stroke()
    y = 4 * STRINGY + (STRINGY / 2);
    ctx.beginPath();
    ctx.arc(x, y, r, 0, 2 * Math.PI);
    ctx.fill();
    ctx.stroke();
}

function drawFrettedNote(FRETNO, STRINGNO, NOTENAME, STRINGX, STRINGY) {
    // draw a A at fret 5, string 1
    //FRETNO = 5;
    //STRINGNO = 1;
    //STRINGX = 100;
    //STRINGY = 50;
   
    ctx.beginPath();
    x = FRETNO * STRINGX - (STRINGX / 2);
    y = STRINGNO * STRINGY;
    r = 10;

    ctx.fillStyle = "red";
    ctx.strokeStyle = "red";
    ctx.arc(x, y, r, 0, 2 * Math.PI);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "blue";
    ctx.font = "30px Arial";
    ctx.fillText(NOTENAME, x, y);
    ctx.fillStyle = "black";
    ctx.strokeSytle = "black";
}

function getNotes(intervalArray, rootNote) {
    const notes = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
    //console.log("getNotes " + intervalArray);
    //console.log("getNotes " + rootNote);
    var noteOffset = 0;
    var i = 0;
    while(i < notes.length) {
        if (notes[i] == rootNote) {
	    noteOffset = i;
            break;
	}
	i++;
    }
    //console.log("getNotes note offset " + i + " ## " + intervalArray.length + " " + intervalArray + " " + notes.length);
    var notesArray = []
    for (var i = 0; i < intervalArray.length; i++) {
        //console.log("getNotes interval " + intervalArray[i] + " " + intervalArray[i] + " " + noteOffset);
	//console.log("@@@ " + intervalArray)
	//console.log("@@@ " + intervalArray[i])
	//console.log("@@@ " + i)
	//console.log("@@@ " + noteOffset)
	//console.log("@@@ " + notes.length)
	//console.log("@@@ " + notes)
	var A = Number(intervalArray[i])
	var B = Number(noteOffset)
	var C = Number(notes.length)
	//console.log("@@@ ABC " + A + " " + B + " " + C)
	var D = Number(A + B)
	//console.log("@@@ D " + D + " T " + typeof(D))
	var E = Number(D % C)
	//console.log("@@@ E " + E)
	//console.log("@@@ " + (intervalArray[i] + noteOffset) % notes.length);
	// things were getting cast to string rather than number and causing errors
	var intervalNote = E //(intervalArray[i] + noteOffset) % notes.length;
	//console.log("@@@ getNotes intervalNote " + intervalNote + " note " + notes[intervalNote]);
	notesArray.push(notes[intervalNote]);
    }
    return(notesArray);
}

function getFretsForNoteOnString(STRINGNO, noteToGet) {
    // eg for string 1, note A, we should get 5
    // we make a map of the starting note on each string
    // we get this note using STRINGO as a key
    // we iterate over notes to find the offset in the scale for this string
    // from this offet, we iterate until we find the noteToGet
    // we now know the fretNo for this note on this string
    let notes = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
    stringnotes = new Map([
        [1, "E"],
	[2, "B"],
	[3, "G"],
        [4, "D"],
	[5, "A"],
	[6, "E"]
    ]);
    let notename = stringnotes.get(STRINGNO);
    console.log("notename " + STRINGNO + " " + notename + " noteToGet " + noteToGet);
    let i = 0;
    let fretNo = 0;
    let offset = 0;
    // get note offset
    while(i < notes.length) {
        if(notes[i] == notename) {
            offset = i;
	    break;
	}
        i++;
    }
 
    console.log("offset " + offset);
    // get note position on string
    i = 0;
    while(i < notes.length) {
        if(notes[(i + offset) % notes.length] == noteToGet) {
            fretNo = i;
	    break;
	}
	i++;
    }
    console.log("fretno " + fretNo + " noteToGet " + noteToGet);
    return(fretNo);
}
