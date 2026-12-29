function hitung() {
  const angka1 = parseFloat(document.getElementById("angka1").value);

  const angka2 = parseFloat(document.getElementById("angka2").value);

  const operator = document.getElementById("operator").value;
  const tampilHasil = document.getElementById("hasil");

  let hasil;

  if (isNaN(angka1) || isNaN(angka2)) {
    tampilHasil.textContent = "Masukkan angka yang valid";
    return;
  }

  switch (operator) {
    case "+":
      hasil = angka1 + angka2;
      break;

    case "-":
      hasil = angka1 - angka2;
      break;

    case "*":
      hasil = angka1 * angka2;
      break;

    case "/":
      if (angka2 === 0) {
        tampilHasil.textContent = "Pembagian dengan nol tidak diperbolehkan";
        return;
      }

      hasil = angka1 / angka2;
      break;

    default:
      hasil = "Operasi tidak valid";
  }

  tampilHasil.textContent = hasil;
}

function clearForm() {
  document.getElementById("angka1").value = "";
  document.getElementById("angka2").value = "";
  document.getElementById("operator").value = "+";
  document.getElementById("hasil").textContent = "0";
}
