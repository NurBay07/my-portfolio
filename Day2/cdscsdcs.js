function deposit() {
      let amount = Number(document.getElementById("amount").value);
      if (amount <= 0) {
        document.getElementById("info").innerText = "Сома дұрыс емес!";
        return;
      }
      balance += amount;
      document.getElementById("balance").innerText = balance;
      document.getElementById("info").innerText = `Сен ${amount}₸ қостың ✅`;
    }

    function withdraw() {
      let amount = Number(document.getElementById("amount").value);
      if (amount <= 0) {
        document.getElementById("info").innerText = "Сома дұрыс емес!";
        return;
      }
      if (amount > balance) {
        document.getElementById("info").innerText = "Ақша жетпейді ❌";
      } else {
        balance -= amount;
        document.getElementById("balance").innerText = balance;
        document.getElementById("info").innerText = `Сен ${amount}₸ алдың ✅`;
      }
    }