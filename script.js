const MORSE_MAP = {
'A':'.-','B':'-...','C':'-.-.','D':'-..','E':'.','F':'..-.',
'0':'-----','1':'.----','2':'..---','3':'...--','4':'....-',
'5':'.....','6':'-....','7':'--...','8':'---..','9':'----.'
};

const REVERSE_MORSE = Object.fromEntries(
Object.entries(MORSE_MAP).map(([k,v])=>[v,k])
);

function encryptString(text,key){
const b64 = btoa(text);
let out = '';

for(let i=0;i<b64.length;i++){
out += String.fromCharCode((b64.charCodeAt(i)+key)%256);
}

return out;
}

function decryptString(text,key){
let b64 = '';

for(let i=0;i<text.length;i++){
b64 += String.fromCharCode((text.charCodeAt(i)-key+256)%256);
}

return atob(b64);
}

function stringToHex(str){
let hex = '';

for(let i=0;i<str.length;i++){
hex += str.charCodeAt(i).toString(16).padStart(2,'0');
}

return hex.toUpperCase();
}

function hexToString(hex){
let str = '';

for(let i=0;i<hex.length;i+=2){
str += String.fromCharCode(parseInt(hex.substr(i,2),16));
}

return str;
}

function hexToMorse(hex){
return hex.split('').map(c => MORSE_MAP[c] || '?').join(' ');
}

function morseToHex(morse){
const tokens = morse.trim().split(/\s+/);
let hex = '';

for(let t of tokens){
if(!REVERSE_MORSE[t]) return null;
hex += REVERSE_MORSE[t];
}

return hex;
}

function encryptAndSend(){

const sender = document.getElementById("senderId").value;
const recipient = document.getElementById("recipientId").value;
const message = document.getElementById("plainText").value;
const key = parseInt(document.getElementById("key").value);

const payload = {
sender: sender,
recipient: recipient,
message: message,
time: new Date().toISOString()
};

const encrypted = encryptString(JSON.stringify(payload),key);
const hex = stringToHex(encrypted);
const morse = hexToMorse(hex);

document.getElementById("burstBox").textContent = hex;
document.getElementById("morseBox").textContent = morse;

document.getElementById("encryptedInput").value = hex;

}

function decryptPayload(){

const input = document.getElementById("encryptedInput").value.trim();
const key = parseInt(document.getElementById("recvKey").value);

let encryptedRaw;

if(/[.\-]/.test(input)){
const hex = morseToHex(input);
encryptedRaw = hexToString(hex);
}
else{
encryptedRaw = hexToString(input);
}

try{

const json = decryptString(encryptedRaw,key);
const data = JSON.parse(json);

document.getElementById("decryptedOut").innerHTML =
"Sender: "+data.sender+"<br>"+
"Recipient: "+data.recipient+"<br>"+
"Message: "+data.message+"<br>"+
"Time: "+data.time;

}
catch{
alert("Decryption failed. Wrong key or corrupted message.");
}

}

function clearSender(){
document.getElementById("plainText").value = "";
}

function clearReceiver(){
document.getElementById("encryptedInput").value = "";
document.getElementById("decryptedOut").innerHTML = "";
}