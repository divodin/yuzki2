$(document).ready(function () {
  // 1. Update Tanggal & Jam Real-Time
  function updateClock() {
    const now = new Date();
    const days = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
    const months = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];

    const dateStr = `${days[now.getDay()]}, ${now.getDate()} ${months[now.getMonth()]} ${now.getFullYear()}`;
    const hours = String(now.getHours()).padStart(2, "0");
    const minutes = String(now.getMinutes()).padStart(2, "0");

    $("#liveDate").text(dateStr);
    $("#liveClock").text(`${hours}:${minutes}`);
  }
  updateClock();
  setInterval(updateClock, 30000);

  // 2. Navigasi Sidebar Active State
  $("#sidebarNav .nav-link").on("click", function (e) {
    var targetHref = $(this).attr("href");

    if (!targetHref || targetHref === "#") {
      e.preventDefault();
      $("#sidebarNav .nav-link").removeClass("active");
      $(this).addClass("active");

      const sidebarEl = document.getElementById("sidebarMenu");
      const offcanvasInstance = bootstrap.Offcanvas.getInstance(sidebarEl);
      if (offcanvasInstance) {
        offcanvasInstance.hide();
      }
    }
  });

  // 3. Toggle Sembunyikan / Tampilkan Saldo Kas Laci
  let isSaldoVisible = true;
  $("#toggleSaldoBtn").on("click", function () {
    const $saldo = $("#saldoKas");
    const $icon = $(this).find("i");

    if (isSaldoVisible) {
      $saldo.text("Rp •••••••");
      $icon.removeClass("bi-eye").addClass("bi-eye-slash");
    } else {
      $saldo.text($saldo.data("saldo"));
      $icon.removeClass("bi-eye-slash").addClass("bi-eye");
    }
    isSaldoVisible = !isSaldoVisible;
  });

  // 4. Grafik Penjualan Interaktif (Chart.js)
  const chartDatasets = {
    7: {
      subtitle: "Grafik penjualan selama 7 hari terakhir",
      labels: ["14 Nov", "15 Nov", "16 Nov", "17 Nov", "18 Nov", "19 Nov", "20 Nov"],
      values: [145000, 180000, 165000, 225000, 210000, 263000, 300000]
    },
    30: {
      subtitle: "Grafik penjualan selama 30 hari terakhir",
      labels: ["Mgg 1", "Mgg 2", "Mgg 3", "Mgg 4", "Hari Ini"],
      values: [215000, 310000, 275000, 485000, 300000]
    }
  };

  function formatRupiah(num) {
    return "Rp " + Number(num || 0).toLocaleString("id-ID");
  }

  const ctx = document.getElementById("salesChart").getContext("2d");
  const initialRange = chartDatasets["7"];

  const salesChart = new Chart(ctx, {
    type: "line",
    data: {
      labels: initialRange.labels,
      datasets: [{
        label: "Penjualan",
        data: initialRange.values,
        borderColor: "#1bb5a6",
        backgroundColor: "rgba(27, 181, 166, 0.18)",
        borderWidth: 3,
        tension: 0.4,
        fill: true,
        pointRadius: 4,
        pointHoverRadius: 6,
        pointBackgroundColor: "#006a61",
        pointBorderColor: "#ffffff",
        pointBorderWidth: 2
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: {
        mode: "index",
        intersect: false
      },
      plugins: {
        legend: {
          display: false
        },
        tooltip: {
          backgroundColor: "#233430",
          titleColor: "#75f7e7",
          bodyColor: "#ffffff",
          padding: 10,
          cornerRadius: 10,
          displayColors: false,
          callbacks: {
            label: function (context) {
              return formatRupiah(context.parsed.y);
            }
          }
        }
      },
      scales: {
        x: {
          grid: {
            display: false
          },
          ticks: {
            color: "#3c4947",
            font: {
              family: "Poppins",
              size: 11,
              weight: "600"
            }
          }
        },
        y: {
          beginAtZero: true,
          border: {
            dash: [4, 4]
          },
          grid: {
            color: "#e4f8f3"
          },
          ticks: {
            color: "#3c4947",
            font: {
              family: "Poppins",
              size: 11
            },
            callback: function (value) {
              return "Rp " + (value / 1000) + "k";
            }
          }
        }
      }
    }
  });

  function updateSalesChart(rangeKey) {
    const selected = chartDatasets[rangeKey] || chartDatasets["7"];
    const peak = Math.max.apply(null, selected.values);

    $("#chartSubtitle").text(selected.subtitle);
    $("#peakValue").text(formatRupiah(peak));

    salesChart.data.labels = selected.labels;
    salesChart.data.datasets[0].data = selected.values;
    salesChart.update();
  }

  updateSalesChart("7");

  $("#chartRangeSelect").on("change", function () {
    updateSalesChart($(this).val());
  });

  // 5. Notifikasi Toast untuk Tombol Aksi & Keluar
  const toastEl = new bootstrap.Toast(document.getElementById("actionToast"), { delay: 2500 });

  $(".btn-action").on("click", function (e) {
    const targetUrl = $(this).attr("href");
    const message = $(this).data("action");

    if (!targetUrl || targetUrl === "#") {
      e.preventDefault();
      if (message) {
        $("#toastMessage").text(message);
        toastEl.show();
      }
      return;
    }

    e.preventDefault();
    if (message) {
      $("#toastMessage").text(message);
      toastEl.show();
    }

    setTimeout(function () {
      window.location.href = targetUrl;
    }, 400);
  });

  $(".btn-logout").on("click", function (e) {
    e.preventDefault();
    const targetUrl = $(this).attr("href");
    if (confirm("Apakah Anda yakin ingin keluar dari shift ini?")) {
      $("#toastMessage").text("Berhasil keluar dari sesi kasir.");
      toastEl.show();
      if (targetUrl && targetUrl !== "#") {
        setTimeout(function () {
          window.location.href = targetUrl;
        }, 500);
      }
    }
  });
});