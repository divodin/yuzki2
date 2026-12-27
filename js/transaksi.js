$(function () {
  var orderType = "Dine In";
  var qty = 1;
  var cart = [];
  var lastReceipt = null;
  var totalSalesToday = 1482000;
  var totalTxCount = 94;

  var txSuccessModal = new bootstrap.Modal(document.getElementById("txSuccessModal"));
  var receiptModal = new bootstrap.Modal(document.getElementById("receiptModal"));

  function formatRp(num) {
    return "Rp " + Number(num || 0).toLocaleString("id-ID");
  }

  function getSubtotal() {
    var total = 0;
    $.each(cart, function (_, item) {
      total += item.price * item.qty;
    });
    return total;
  }

  function getCash() {
    return Math.max(0, parseInt($("#cashInput").val(), 10) || 0);
  }

  function updatePaymentSummary() {
    var subtotal = getSubtotal();
    var cash = getCash();
    var change = Math.max(0, cash - subtotal);

    $("#subtotalDisplay").text(formatRp(subtotal));
    $("#changeDisplay").text(formatRp(change));
  }

  function renderCart() {
    var $list = $("#cartItemsList");
    var totalItems = 0;
    $.each(cart, function (_, item) {
      totalItems += item.qty;
    });

    $("#cartCountLabel").text(totalItems + " Menu Dipilih");

    if (cart.length === 0) {
      $list.addClass("d-none").empty();
      $("#emptyCartBox").removeClass("d-none");
    } else {
      $("#emptyCartBox").addClass("d-none");
      $list.removeClass("d-none").empty();

      $.each(cart, function (idx, item) {
        var rowHtml =
          '<div class="cart-item-card">' +
            '<div class="row g-2 align-items-center justify-content-between">' +
              '<div class="col">' +
                '<div class="fw-bold text-dark-ink small">' + item.name + "</div>" +
                '<div class="text-muted-teal" style="font-size: 11px;">' + item.qty + "x " + formatRp(item.price) + "</div>" +
              "</div>" +
              '<div class="col-auto text-end">' +
                '<div class="fw-bold text-dark-teal small">' + formatRp(item.price * item.qty) + "</div>" +
                '<button type="button" class="btn btn-link text-danger p-0 btn-remove-item" data-index="' + idx + '" style="font-size: 11px;">Hapus</button>' +
              "</div>" +
            "</div>" +
          "</div>";
        $list.append(rowHtml);
      });
    }

    updatePaymentSummary();
  }

  function buildReceiptData() {
    var buyer = $.trim($("#buyerName").val()) || "Zira";
    var dateVal = $.trim($("#txDate").val()) || "20/11/2026";
    var spotVal = $.trim($("#diningSpot").val()) || "Gazebo Belakang";
    var kasir = $.trim($("#kasirName").text().replace("Kasir:", "")) || "Yuzki";

    var itemsForReceipt = cart.length > 0
      ? cart.slice()
      : [
          { name: "Nasi Pecel", price: 7000, qty: 1 },
          { name: "Air Mineral", price: 3000, qty: 1 }
        ];

    var subtotal = 0;
    $.each(itemsForReceipt, function (_, item) {
      subtotal += item.price * item.qty;
    });

    var cashVal = cart.length > 0 ? getCash() : (getCash() > 0 ? getCash() : 50000);
    var changeVal = Math.max(0, cashVal - subtotal);

    return {
      kasir: kasir,
      pelanggan: buyer,
      waktuTipe: dateVal + " • " + orderType,
      tempat: spotVal,
      items: itemsForReceipt,
      total: subtotal,
      cash: cashVal,
      change: changeVal
    };
  }

  function populateReceiptModal(data) {
    $("#rcptKasir").text(data.kasir);
    $("#rcptPelanggan").text(data.pelanggan);
    $("#rcptWaktuTipe").text(data.waktuTipe);
    $("#rcptTempat").text(data.tempat);
    $("#rcptTotal").text(formatRp(data.total));
    $("#rcptCash").text(formatRp(data.cash));
    $("#rcptChange").text(formatRp(data.change));

    var $itemsBox = $("#rcptItemsList");
    $itemsBox.empty();

    $.each(data.items, function (_, item) {
      var itemHtml =
        '<div class="row g-1 align-items-start">' +
          '<div class="col-8">' +
            '<div class="receipt-item-name">' + item.name + "</div>" +
            '<div class="receipt-item-sub">' + item.qty + "x " + formatRp(item.price) + "</div>" +
          "</div>" +
          '<div class="col-4 text-end">' +
            '<div class="receipt-item-subtotal">' + formatRp(item.price * item.qty) + "</div>" +
          "</div>" +
        "</div>";
      $itemsBox.append(itemHtml);
    });
  }

  // Toggle Dine In / Take Away
  $(".order-type-btn").on("click", function () {
    $(".order-type-btn").removeClass("active");
    $(this).addClass("active");
    orderType = $(this).data("type");
  });

  // Stepper Kuantitas
  $("#btnQtyMinus").on("click", function () {
    if (qty > 1) {
      qty--;
      $("#qtyValue").text(qty);
    }
  });

  $("#btnQtyPlus").on("click", function () {
    qty++;
    $("#qtyValue").text(qty);
  });

  // Tambah item ke keranjang
  $("#btnAddToCart").on("click", function () {
    var $opt = $("#selectProduct option:selected");
    var prodId = $opt.val();
    var prodName = $opt.data("name");
    var prodPrice = parseInt($opt.data("price"), 10) || 0;

    var existing = null;
    $.each(cart, function (_, item) {
      if (item.id === prodId) {
        existing = item;
        return false;
      }
    });

    if (existing) {
      existing.qty += qty;
    } else {
      cart.push({
        id: prodId,
        name: prodName,
        price: prodPrice,
        qty: qty
      });
    }

    qty = 1;
    $("#qtyValue").text(qty);
    renderCart();
  });

  // Hapus satu item keranjang
  $(document).on("click", ".btn-remove-item", function () {
    var idx = $(this).data("index");
    cart.splice(idx, 1);
    renderCart();
  });

  // Kosongkan keranjang
  $("#btnClearCart").on("click", function () {
    cart = [];
    $("#cashInput").val(0);
    renderCart();
  });

  // Update kembalian saat uang pembeli berubah
  $("#cashInput").on("input", function () {
    updatePaymentSummary();
  });

  // Tambah Transaksi -> Tampilkan popup "Transaksi berhasil ditambahkan"
  $("#btnAddTransaction").on("click", function () {
    var receiptSnapshot = buildReceiptData();
    lastReceipt = receiptSnapshot;

    totalSalesToday += receiptSnapshot.total;
    totalTxCount += 1;
    $("#totalPenjualanHariIni").text(formatRp(totalSalesToday));
    $("#totalTransaksiCount").text(totalTxCount + " Struk");

    txSuccessModal.show();
  });

  // Setelah klik "Mengerti" pada popup sukses, reset keranjang
  $("#btnMengerti").on("click", function () {
    cart = [];
    $("#buyerName").val("");
    $("#diningSpot").val("");
    $("#cashInput").val(0);
    renderCart();
  });

  // Tampilkan Struk
  $("#btnShowReceipt").on("click", function () {
    var data = lastReceipt || buildReceiptData();
    populateReceiptModal(data);
    receiptModal.show();
  });

  // Cetak Struk (Thermal 58mm)
  $("#btnPrintThermal").on("click", function () {
    window.print();
  });

  // Toggle Kas Laci
  $("#toggleSaldoBtn").on("click", function () {
    var $saldo = $("#saldoKas");
    var $icon = $(this).find("i");
    var asli = $saldo.data("saldo");

    if ($saldo.text() === "•••••••") {
      $saldo.text(asli);
      $icon.removeClass("bi-eye-slash").addClass("bi-eye");
    } else {
      $saldo.text("•••••••");
      $icon.removeClass("bi-eye").addClass("bi-eye-slash");
    }
  });

  renderCart();
});
  