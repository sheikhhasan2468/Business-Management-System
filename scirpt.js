 let totalExpenses = 0;
    let totalSales = 0;

    function updateProfit() {
      let profit = totalSales - totalExpenses;
      document.getElementById('profit').textContent = profit;
      document.getElementById('profit').style.color = profit >= 0 ? 'green' : 'red';
    }

    function buyProduct() {
      let name = document.getElementById('productName').value;
      let price = parseFloat(document.getElementById('productPrice').value);
      let details = document.getElementById('details').value;

      if (!name || !price) {
        alert('Please enter product name and price!');
        return;
      }

      totalExpenses += price;
      document.getElementById('expenses').textContent = totalExpenses;

      let div = document.createElement('div');
      div.className = 'transaction buy-tx';
      div.innerHTML = `<strong>BUY:</strong> ${name} - $${price} <br><em>${details}</em>`;
      document.getElementById('resultDiv').appendChild(div);

      updateProfit();
    }

    function sellProduct() {
      let name = document.getElementById('productName').value;
      let price = parseFloat(document.getElementById('productPrice').value);
      let details = document.getElementById('details').value;

      if (!name || !price) {
        alert('Please enter product name and price!');
        return;
      }

      totalSales += price;
      document.getElementById('sales').textContent = totalSales;

      let div = document.createElement('div');
      div.className = 'transaction sell-tx';
      div.innerHTML = `<strong>SELL:</strong> ${name} - $${price} <br><em>${details}</em>`;
      document.getElementById('resultDiv').appendChild(div);

      updateProfit();
    }