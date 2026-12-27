$(function () {
  var baseTransactions = [
    {
      id: 1, date: "2026-11-20", time: "11:45 WIB", kasir: "Yuzki",
      buyer: "Patricia Wida", type: "Dine In", location: "Gazebo Belakang",
      payment: "Tunai", cash: 50000,
      items: [
        { name: "Nasi Pecel", qty: 1, price: 7000 },
        { name: "Air Mineral", qty: 1, price: 3000 }
      ]
    },
    {
      id: 2, date: "2026-11-20", time: "11:12 WIB", kasir: "Yuzki",
      buyer: "Zira", type: "Take Away", location: "",
      payment: "Tunai", cash: 50000,
      items: [{ name: "Nasi Ayam Penyet", qty: 2, price: 10000 }]
    },
    {
      id: 3, date: "2026-11-19", time: "13:05 WIB", kasir: "Yuzki",
      buyer: "Ajeng Saskia", type: "Dine In", location: "",
      payment: "QRIS", cash: 13000,
      items: [
        { name: "Nasi Pecel", qty: 1, price: 7000 },
        { name: "Es Teh", qty: 1, price: 4000 },
        { name: "Gorengan", qty: 2, price: 1000 }
      ]
    },
    {
      id: 4, date: "2026-11-19", time: "12:20 WIB", kasir: "Yuzki",
      buyer: "Raka Pratama", type: "Dine In", location: "Meja Depan 2",
      payment: "Tunai", cash: 20000,
      items: [
        { name: "Nasi Ayam Penyet", qty: 1, price: 10000 },
        { name: "Es Teh", qty: 1, price: 4000 }
      ]
    },
    {
      id: 5, date: "2026-11-19", time: "10:50 WIB", kasir: "Yuzki",
      buyer: "Nadia Putri", type: "Take Away", location: "",
      payment: "Tunai", cash: 10000,
      items: [{ name: "Nasi Pecel", qty: 1, price: 7000 }]
    }
  ];

  var extraNames = [
    "Bima Santoso", "Dewi Lestari", "Fajar Nugroho", "Gita Maharani", "Hendra Wijaya",
    "Intan Permata", "Joko Susilo", "Karina Ayu", "Lukman Hakim", "Maya Sari",
    "Naufal Rizky", "Olivia Rahma", "Putra Aditya", "Qori Amelia", "Rizky Ramadhan"
  ];
  var transactions = baseTransactions.slice();
  for (var i = 6; i <= 16; i++) {
    var nama = extraNames[(i - 6) % extraNames.length];
    var isQris = i % 3 === 0;
    var isTakeAway = i % 2 === 0;
    transactions.push({
      id: i,
      date: i <= 10 ? "2026-11-20" : "2026-11-19",
      time: "14:" + String((i * 3) % 60).padStart(2, "0") + " WIB",
      kasir: "Yuzki",
      buyer: nama,
      type: isTakeAway ? "Take Away" : "Dine In",
      location: isTakeAway ? "" : "Meja " + ((i % 4) + 1),
      payment: isQris ? "QRIS" : "Tunai",
      cash: 20000,
      items: [
        { name: "Nasi Pecel", qty: 1, price: 7000 },
        { name: "Es Teh", qty: 1, price: 4000 }
      ]
    });
  }

  var currentPage = 1;
  var pageSize = $("#pageSizeSelect").val() || "5";
  var appliedStart = $("#periodeStart").val();
  var appliedEnd = $("#periodeEnd").val();
  var receiptModal = new bootstrap.Modal(document.getElementById("receiptModal"));

  function formatRp(num) {
    return "Rp " + Number(num || 0).toLocaleString("id-ID");
  }

  function formatDisplayDate(isoDate) {
    if (!isoDate || isoDate.indexOf("-") === -1) return isoDate || "-";
    var parts = isoDate.split("-");
    return parts[2] + "/" + parts[1] + "/" + parts[0];
  }

  function getTxTotal(tx) {
    var total = 0;
    $.each(tx.items, function (_, it) {
      total += it.qty * it.price;
    });
    return total;
  }

  function getFilteredTransactions() {
    var keyword = $.trim($("#searchInput").val()).toLowerCase();

    return $.grep(transactions, function (tx) {
      if (appliedStart && tx.date < appliedStart) {
        return false;
      }
      if (appliedEnd && tx.date > appliedEnd) {
        return false;
      }

      if (!keyword) {
        return true;
      }

      var itemText = $.map(tx.items, function (it) {
        return it.name;
      }).join(" ").toLowerCase();

      return (
        tx.buyer.toLowerCase().indexOf(keyword) !== -1 ||
        tx.type.toLowerCase().indexOf(keyword) !== -1 ||
        tx.location.toLowerCase().indexOf(keyword) !== -1 ||
        tx.payment.toLowerCase().indexOf(keyword) !== -1 ||
        itemText.indexOf(keyword) !== -1
      );
    });
  }

  function updateSummary(list) {
    var totalOmset = 0;
    var tunaiCount = 0;
    var qrisCount = 0;

    $.each(list, function (_, tx) {
      totalOmset += getTxTotal(tx);
      if (tx.payment === "QRIS") {
        qrisCount++;
      } else {
        tunaiCount++;
      }
    });

    $("#summaryTotalTx").text(list.length);
    $("#summaryTotalOmset").text(Number(totalOmset).toLocaleString("id-ID"));
    $("#badgeTotalData").text(list.length + " Data");
    $("#legendTunai").text("Tunai: " + tunaiCount + " Transaksi");
    $("#legendQris").text("QRIS: " + qrisCount + " Transaksi");
  }

  function renderPagination(totalItems, totalPages) {
    var $ctrl = $("#paginationControls");
    $ctrl.empty();

    if (pageSize === "all" || totalItems === 0 || totalPages <= 1) {
      return;
    }

    var $prev = $('<button type="button" class="btn page-nav-btn" aria-label="Halaman sebelumnya"><i class="bi bi-chevron-left"></i></button>');
    $prev.prop("disabled", currentPage <= 1);
    $prev.on("click", function () {
      if (currentPage > 1) {
        currentPage--;
        renderTable();
      }
    });
    $ctrl.append($prev);

    for (var p = 1; p <= totalPages; p++) {
      var $btn = $('<button type="button" class="btn page-num-btn"></button>')
        .text(p)
        .toggleClass("active", p === currentPage);
      (function (pageNum) {
        $btn.on("click", function () {
          currentPage = pageNum;
          renderTable();
        });
      })(p);
      $ctrl.append($btn);
    }

    var $next = $('<button type="button" class="btn page-nav-btn" aria-label="Halaman berikutnya"><i class="bi bi-chevron-right"></i></button>');
    $next.prop("disabled", currentPage >= totalPages);
    $next.on("click", function () {
      if (currentPage < totalPages) {
        currentPage++;
        renderTable();
      }
    });
    $ctrl.append($next);
  }

  function renderTable() {
    var filtered = getFilteredTransactions();
    updateSummary(filtered);

    var isAll = pageSize === "all";
    var numericLimit = isAll ? filtered.length : (parseInt(pageSize, 10) || 5);
    var totalPages = isAll || numericLimit <= 0 ? 1 : Math.max(1, Math.ceil(filtered.length / numericLimit));

    if (currentPage > totalPages) {
      currentPage = totalPages;
    }

    var startIdx = isAll ? 0 : (currentPage - 1) * numericLimit;
    var endIdx = isAll ? filtered.length : Math.min(startIdx + numericLimit, filtered.length);
    var pageItems = filtered.slice(startIdx, endIdx);

    var $tbody = $("#laporanTableBody");
    $tbody.empty();

    if (pageItems.length === 0) {
      $tbody.append(
        '<tr><td colspan="7" class="text-center text-muted-teal py-4">Tidak ada data transaksi pada rentang tanggal/pencarian ini.</td></tr>'
      );
    } else {
      $.each(pageItems, function (_, tx) {
        var locBadge = tx.type === "Take Away"
          ? '<span class="loc-pill loc-pill-takeaway"><i class="bi bi-bag"></i>Take Away</span>'
          : '<span class="loc-pill"><i class="bi bi-cup-hot"></i>' +
              (tx.location ? tx.type + " (" + tx.location + ")" : tx.type) +
            "</span>";

        var itemChips = $.map(tx.items, function (it) {
          return '<div class="item-chip mb-1">' + it.name + " <strong>(" + it.qty + ")</strong></div>";
        }).join("");

        var payBadge = tx.payment === "QRIS"
          ? '<span class="pay-pill-qris"><i class="bi bi-qr-code"></i>QRIS</span>'
          : '<span class="pay-pill-tunai"><i class="bi bi-cash"></i>Tunai</span>';

        var totalTx = getTxTotal(tx);

        var rowHtml =
          "<tr>" +
            '<td><div class="fw-bold text-dark-ink small">' + formatDisplayDate(tx.date) + '</div><div class="text-muted-teal fw-bold" style="font-size:11px;">' + tx.time + "</div></td>" +
            '<td><span class="fw-bold text-dark-ink small">' + tx.buyer + "</span></td>" +
            "<td>" + locBadge + "</td>" +
            "<td>" + itemChips + "</td>" +
            "<td>" + payBadge + "</td>" +
            '<td class="text-end"><span class="fw-bolder text-dark-ink fs-6">' + formatRp(totalTx) + "</span></td>" +
            '<td class="text-center"><button type="button" class="btn btn-lihat-struk d-inline-flex align-items-center gap-1" data-id="' + tx.id + '"><i class="bi bi-receipt"></i><span>Lihat Struk</span></button></td>' +
          "</tr>";

        $tbody.append(rowHtml);
      });
    }

    var shownStart = filtered.length === 0 ? 0 : startIdx + 1;
    $("#paginationInfo").html(
      'Menampilkan <strong class="text-dark-ink">' + shownStart + " - " + endIdx +
      '</strong> dari <strong class="text-dark-ink">' + filtered.length + "</strong> transaksi"
    );

    renderPagination(filtered.length, totalPages);
  }

  function exportToExcel() {
    var rows = getFilteredTransactions();
    var totalOmset = 0;

    var tableRows = $.map(rows, function (tx, index) {
      var totalTx = getTxTotal(tx);
      totalOmset += totalTx;
      var itemsStr = $.map(tx.items, function (it) {
        return it.name + " (" + it.qty + ")";
      }).join(", ");
      var locStr = tx.location ? tx.type + " (" + tx.location + ")" : tx.type;

      return (
        "<tr>" +
          "<td>" + (index + 1) + "</td>" +
          "<td>" + formatDisplayDate(tx.date) + "</td>" +
          "<td>" + tx.time + "</td>" +
          "<td>" + tx.buyer + "</td>" +
          "<td>" + locStr + "</td>" +
          "<td>" + itemsStr + "</td>" +
          "<td>" + tx.payment + "</td>" +
          "<td>" + totalTx + "</td>" +
        "</tr>"
      );
    }).join("");

    var htmlExcel =
      '<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40">' +
      "<head><meta charset='UTF-8'></head>" +
      "<body>" +
      "<h3>Laporan Penjualan Kantin Yuzki Mak Ti</h3>" +
      "<p>Periode: " + formatDisplayDate(appliedStart) + " s/d " + formatDisplayDate(appliedEnd) + "</p>" +
      "<table border='1'>" +
      "<thead><tr><th>No</th><th>Tanggal</th><th>Waktu</th><th>Nama Pembeli</th><th>Tipe & Lokasi</th><th>Rincian Item</th><th>Metode Bayar</th><th>Total Pembayaran</th></tr></thead>" +
      "<tbody>" + tableRows + "</tbody>" +
      "<tfoot><tr><td colspan='7'><strong>Total Omset</strong></td><td><strong>" + totalOmset + "</strong></td></tr></tfoot>" +
      "</table></body></html>";

    var blob = new Blob([htmlExcel], { type: "application/vnd.ms-excel;charset=utf-8;" });
    var url = URL.createObjectURL(blob);
    var $link = $("<a></a>")
      .attr("href", url)
      .attr("download", "Laporan_Penjualan_Kantin_Yuzki_" + (appliedStart || "all") + ".xls");
    $("body").append($link);
    $link[0].click();
    $link.remove();
    setTimeout(function () {
      URL.revokeObjectURL(url);
    }, 1000);
  }

  function openReceiptForTx(tx) {
    var totalTx = getTxTotal(tx);
    var cashVal = tx.payment === "QRIS" ? totalTx : (tx.cash >= totalTx ? tx.cash : totalTx);
    var changeVal = Math.max(0, cashVal - totalTx);
    var tempatText = tx.location || (tx.type === "Dine In" ? "Area Kantin" : "Bungkus Bawa Pulang");

    $("#rcptKasir").text(tx.kasir);
    $("#rcptPelanggan").text(tx.buyer);
    $("#rcptWaktuTipe").text(formatDisplayDate(tx.date) + " • " + tx.type);
    $("#rcptTempat").text(tempatText);
    $("#rcptTotal").text(formatRp(totalTx));
    $("#rcptCash").text(formatRp(cashVal));
    $("#rcptChange").text(formatRp(changeVal));

    var $list = $("#rcptItemsList");
    $list.empty();

    $.each(tx.items, function (_, it) {
      var sub = it.qty * it.price;
      $list.append(
        '<div class="row g-1 align-items-start">' +
          '<div class="col-8">' +
            '<div class="receipt-item-name">' + it.name + "</div>" +
            '<div class="receipt-item-sub">' + it.qty + "x " + formatRp(it.price) + "</div>" +
          "</div>" +
          '<div class="col-4 text-end">' +
            '<div class="receipt-item-subtotal">' + formatRp(sub) + "</div>" +
          "</div>" +
        "</div>"
      );
    });

    receiptModal.show();
  }

  $("#periodeStart, #periodeEnd").on("change", function () {
    appliedStart = $("#periodeStart").val();
    appliedEnd = $("#periodeEnd").val();
    currentPage = 1;
    renderTable();
  });

  $("#btnApplyFilter").on("click", function () {
    appliedStart = $("#periodeStart").val();
    appliedEnd = $("#periodeEnd").val();
    currentPage = 1;
    renderTable();
  });

  $("#pageSizeSelect").on("change", function () {
    pageSize = $(this).val();
    currentPage = 1;
    renderTable();
  });

  $("#searchInput").on("input", function () {
    currentPage = 1;
    renderTable();
  });

  $("#btnExportExcel").on("click", function () {
    exportToExcel();
  });

  $(document).on("click", ".btn-lihat-struk", function () {
    var id = parseInt($(this).data("id"), 10);
    var found = null;
    $.each(transactions, function (_, tx) {
      if (tx.id === id) {
        found = tx;
        return false;
      }
    });
    if (found) {
      openReceiptForTx(found);
    }
  });

  $("#btnPrintThermal, #btnCetakRingkasan").on("click", function () {
    window.print();
  });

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

  renderTable();
});