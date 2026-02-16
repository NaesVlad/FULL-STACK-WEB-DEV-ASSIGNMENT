function calculatePAYE() {
  let salary = Number(document.getElementById("salary").value);
  let allowances = Number(document.getElementById("allowances").value);
  let deductions = Number(document.getElementById("deductions").value);

  if (!salary) {
    alert("Enter Basic Pay");
    return;
  }

  let gross = salary + allowances;
  let taxable = gross - deductions;

  let tax1 = 0, tax2 = 0, tax3 = 0, tax4 = 0;
  let band1 = 0, band2 = 0, band3 = 0, band4 = 0;

  if (taxable <= 5100) {
    band1 = taxable;
  } else {
    band1 = 5100;
    taxable -= 5100;

    if (taxable <= 2000) {
      band2 = taxable;
    } else {
      band2 = 2000;
      taxable -= 2000;

      if (taxable <= 2100) {
        band3 = taxable;
      } else {
        band3 = 2100;
        taxable -= 2100;
        band4 = taxable;
      }
    }
  }

  let paye = tax1 + tax2 + tax3 + tax4  
  let net = gross - deductions - paye;

  document.getElementById("gross").textContent = "K" + gross.toFixed(2);
  document.getElementById("paye").textContent = "K" + paye.toFixed(2);
  document.getElementById("net").textContent = "K" + net.toFixed(2);

  document.getElementById("band1").textContent = band1.toFixed(2);
  document.getElementById("band2").textContent = band2.toFixed(2);
  document.getElementById("band3").textContent = band3.toFixed(2);
  document.getElementById("band4").textContent = band4.toFixed(2);

  document.getElementById("tax1").textContent = tax1.toFixed(2);
  document.getElementById("tax2").textContent = tax2.toFixed(2);
  document.getElementById("tax3").textContent = tax3.toFixed(2);
  document.getElementById("tax4").textContent = tax4.toFixed(2);
}

function resetForm() {
  document.getElementById("salary").value = "";
  document.getElementById("allowances").value = "";
  document.getElementById("deductions").value = "";
  document.getElementById("gross").textContent = "K0";
  document.getElementById("paye").textContent = "K0";
  document.getElementById("net").textContent = "K0";
  document.getElementById("band1").textContent = "0";
  document.getElementById("band2").textContent = "0";
  document.getElementById("band3").textContent = "0";
  document.getElementById("band4").textContent = "0";
}