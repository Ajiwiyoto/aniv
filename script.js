const message = `ngga kerasa ya hari ini genap sebulan kita pacaran, sebulan mungkin masih awal tapi buat akuu senang dihubungan ini karna bisa nembak kamu secaraa langsungg. \n\naku pengen kita terus tumbuh bareng, saling dukung, dan saling temenin dalam hal apa pun. makasih ya udah nerima aku dengan segala kekurangan aku, dan makasih juga karena kamu selalu jadi alasan kenapa aku kuat dan semangat (walau kita ga ketemu).  \n\nsemoga kita masih bisa terus terus bersama untuk kedepannyaaa. aku bakalan akan selalu jaga kamu dan hubungan ini sebaik mungkin itu aja keknya ya, i loveeee youuu.`;

function showLetter() {
  document.getElementById("introText").style.opacity = 0;
  document.querySelector(".btn").style.display = "none";

  setTimeout(() => {
    const letterBox = document.getElementById("letterBox");
    const typedText = document.getElementById("typedText");
    letterBox.style.display = "block";
    let i = 0;

    function typeWriter() {
      if (i < message.length) {
        typedText.innerHTML += message.charAt(i);
        i++;
        setTimeout(typeWriter, 30);
      }
    }

    typeWriter();
  }, 600);
}
