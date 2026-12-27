$(function () {
  var products = [
    {
      id: 1,
      name: "Nasi Pecel",
      category: "Makanan",
      icon: "bi-cup-hot",
      desc: "Sayur kangkung, taoge, bumbu kacang gurih pedas & rempeyek.",
      stock: 7,
      minStock: 10,
      unit: "Porsi",
      buyPrice: 5000,
      sellPrice: 7000,
      image: "ab-6-a-xu-b-bi-r-9-k-vh-c-2-g-2-iz-ekm-t-zeoqb-8-i-uj-jowpc-wxg-2-u-um-5-d-ub-kn-68-fv-d-3-j-8-zf-pq-r-9-v-vd-hy-owmls-gfxsj-e-pk-1-fk-c-2-jzl-1-u-04-cl-7-g-evo-pi-p-pnao-y-qx-fwx-ia-pcmvi-3-tm-2-gp-qlo-p-ge-oedm-e-oens-16-nv-2-y-wuvn-wz-q-6-ms-5-qnm-s-dnfzmv-vf-fxn-tq-tml-4-l-wr-7-l-a-xpq-djir-988-zj-3-it-lbx-3-h-kjzv-d-np-5-k-caoml-2-h-1-t-rz-1-w-amz0.png"
    },
    {
      id: 2,
      name: "Nasi Ayam Penyet",
      category: "Makanan",
      icon: "bi-egg-fried",
      desc: "Ayam goreng krispi, sambal terasi uleg segar, tahu & lalapan.",
      stock: 20,
      minStock: 10,
      unit: "Porsi",
      buyPrice: 8000,
      sellPrice: 10000,
      image: "ab-6-a-xu-d-2-nto-dxe-yam-2-b-pp-tp-pxud-1-t-4-u-0-zpk-1-rqd-3-ypt-ayg-d-42-o-jntjepj-d-30-hh-426-yu-qaf-9-v-h-nia-od-2-n-e-eou-li-3-n-5-d-55-a-bya-3-c-nen-19-t-760-u-ye-xd-fa-glw-25-vn-1-p-gp-gud-41699-v-dl-4-aghy-nc-i-hgsnbbb-io-0-eu-128-sulm-a-34-lwdy-bn-0-pz-5-skp-hvx-9-i-xc-g-bt-mgg-7-pm-h-7-ka-26-zno-sex-ma-gs-3-4-aj-8th-qahi-56-l-qz-uz-he-ft-ch0.png"
    },
    {
      id: 3,
      name: "Air Mineral",
      category: "Minuman",
      icon: "bi-cup-straw",
      desc: "Air mineral kemasan botol 600ml dingin & segar.",
      stock: 15,
      minStock: 20,
      unit: "Botol",
      buyPrice: 2500,
      sellPrice: 3000,
      image: "ab-6-a-xu-dm-yj-nyn-46-hu-m-i-9-m-la-dr-p-9-w-ypfg-3-p-rqr-syzr-rxnpb-h-bf-7-zkn-vpe-se-7-d-to-0-l-3-g-n-5-jf-dj-nj-yeo-yl-u-jb-ci-4-q-4-o-wk-70-y-rvlyp-4-pi-b-603-q-4-l-6-eoqq-w-ddg-damjbss-q-9-wm-hc-mccn-b-xvzh-udxl-pda-joab-l-8-e-mb-7-sh-l-nb-gd-66-g-oprpabm-lzif-sg-8-kcd-l-smp-a-7-eunq-vpos-uo-ri-3-j-e-xyhd-id-dkz-loxn-w-7-b-0-g-f-aa-c-hqn-je-6-tt-vm0.png"
    },
    {
      id: 4,
      name: "Es Teh Manis",
      category: "Minuman",
      icon: "bi-cup-straw",
      desc: "Teh melati seduh wangi khas Mak Ti dengan gula tebu asli.",
      stock: 40,
      minStock: 15,
      unit: "Gelas",
      buyPrice: 2000,
      sellPrice: 4000,
      image: "ab-6-a-xu-acd-5-fc-nzvo-255817-r-4-lka-idm-q-ug-ll-89-h-jfdt-8-y-hx-ld-h-pafb-s-idv-9-e-v-4-bci-7-q-g-jz-gg-7-iyccj-jdo-ld-lv-ez-fyq-fh-q-bxdr-6-rcvc-s-9-w-zr-s-yzy-u-4-v-u-7-dshh-sa-k-ltnriu-zpt-0-jvbt-mpi-nck-0-hpmz-v-77-lz-gx-6-e-qq-0-ns-2-o-j-1-qm-z-6-q-do-x-702-a-7-la-1-m-y-rzm-65-f-65-pqa-xjv-b-pe-p-gs-ir-5-g-4-ol-3-k-qjvj-8-sy-t-7-o-gs-0-z-oh-kh-x-720.png"
    },
    {
      id: 5,
      name: "Nasi Pecel",
      category: "Makanan",
      icon: "bi-cup-hot",
      desc: "Sayur kangkung, taoge, bumbu kacang gurih pedas & rempeyek.",
      stock: 7,
      minStock: 10,
      unit: "Porsi",
      buyPrice: 5000,
      sellPrice: 7000,
      image: "ab-6-a-xu-b-bi-r-9-k-vh-c-2-g-2-iz-ekm-t-zeoqb-8-i-uj-jowpc-wxg-2-u-um-5-d-ub-kn-68-fv-d-3-j-8-zf-pq-r-9-v-vd-hy-owmls-gfxsj-e-pk-1-fk-c-2-jzl-1-u-04-cl-7-g-evo-pi-p-pnao-y-qx-fwx-ia-pcmvi-3-tm-2-gp-qlo-p-ge-oedm-e-oens-16-nv-2-y-wuvn-wz-q-6-ms-5-qnm-s-dnfzmv-vf-fxn-tq-tml-4-l-wr-7-l-a-xpq-djir-988-zj-3-it-lbx-3-h-kjzv-d-np-5-k-caoml-2-h-1-t-rz-1-w-amz0.png"
    },
    {
      id: 6,
      name: "Nasi Ayam Penyet",
      category: "Makanan",
      icon: "bi-egg-fried",
      desc: "Ayam goreng krispi, sambal terasi uleg segar, tahu & lalapan.",
      stock: 20,
      minStock: 10,
      unit: "Porsi",
      buyPrice: 8000,
      sellPrice: 10000,
      image: "ab-6-a-xu-d-2-nto-dxe-yam-2-b-pp-tp-pxud-1-t-4-u-0-zpk-1-rqd-3-ypt-ayg-d-42-o-jntjepj-d-30-hh-426-yu-qaf-9-v-h-nia-od-2-n-e-eou-li-3-n-5-d-55-a-bya-3-c-nen-19-t-760-u-ye-xd-fa-glw-25-vn-1-p-gp-gud-41699-v-dl-4-aghy-nc-i-hgsnbbb-io-0-eu-128-sulm-a-34-lwdy-bn-0-pz-5-skp-hvx-9-i-xc-g-bt-mgg-7-pm-h-7-ka-26-zno-sex-ma-gs-3-4-aj-8th-qahi-56-l-qz-uz-he-ft-ch0.png"
    },
    {
      id: 7,
      name: "Air Mineral",
      category: "Minuman",
      icon: "bi-cup-straw",
      desc: "Air mineral kemasan botol 600ml dingin & segar.",
      stock: 15,
      minStock: 20,
      unit: "Botol",
      buyPrice: 2500,
      sellPrice: 3000,
      image: "ab-6-a-xu-dm-yj-nyn-46-hu-m-i-9-m-la-dr-p-9-w-ypfg-3-p-rqr-syzr-rxnpb-h-bf-7-zkn-vpe-se-7-d-to-0-l-3-g-n-5-jf-dj-nj-yeo-yl-u-jb-ci-4-q-4-o-wk-70-y-rvlyp-4-pi-b-603-q-4-l-6-eoqq-w-ddg-damjbss-q-9-wm-hc-mccn-b-xvzh-udxl-pda-joab-l-8-e-mb-7-sh-l-nb-gd-66-g-oprpabm-lzif-sg-8-kcd-l-smp-a-7-eunq-vpos-uo-ri-3-j-e-xyhd-id-dkz-loxn-w-7-b-0-g-f-aa-c-hqn-je-6-tt-vm0.png"
    },
    {
      id: 8,
      name: "Es Teh Manis",
      category: "Minuman",
      icon: "bi-cup-straw",
      desc: "Teh melati seduh wangi khas Mak Ti dengan gula tebu asli.",
      stock: 40,
      minStock: 15,
      unit: "Gelas",
      buyPrice: 2000,
      sellPrice: 4000,
      image: "ab-6-a-xu-acd-5-fc-nzvo-255817-r-4-lka-idm-q-ug-ll-89-h-jfdt-8-y-hx-ld-h-pafb-s-idv-9-e-v-4-bci-7-q-g-jz-gg-7-iyccj-jdo-ld-lv-ez-fyq-fh-q-bxdr-6-rcvc-s-9-w-zr-s-yzy-u-4-v-u-7-dshh-sa-k-ltnriu-zpt-0-jvbt-mpi-nck-0-hpmz-v-77-lz-gx-6-e-qq-0-ns-2-o-j-1-qm-z-6-q-do-x-702-a-7-la-1-m-y-rzm-65-f-65-pqa-xjv-b-pe-p-gs-ir-5-g-4-ol-3-k-qjvj-8-sy-t-7-o-gs-0-z-oh-kh-x-720.png"
    }
  ];

  var activeCategory = "all";
  var searchQuery = "";
  var pendingDeleteIndex = null;
  var uploadedImageData = "";

  var productModal = new bootstrap.Modal(document.getElementById("productModal"));
  var deleteModal = new bootstrap.Modal(document.getElementById("deleteConfirmModal"));
  var successModal = new bootstrap.Modal(document.getElementById("successModal"));

  function formatRp(num) {
    return "Rp " + Number(num || 0).toLocaleString("id-ID");
  }

  function showSuccessModal(title, desc) {
    $("#successModalLabel").text(title);
    $("#successModalDesc").text(desc);
    successModal.show();
  }

  function setDropzonePreview(imageSrc, fileNameText) {
    if (imageSrc) {
      $("#dropzonePreview").attr("src", imageSrc).removeClass("d-none");
      $("#dropzoneIcon").addClass("d-none");
      $("#dropzoneText").text(fileNameText || "Foto terpilih");
      $("#dropzoneSubtext").text("Klik untuk mengganti foto (JPG/PNG, maks 5MB)");
    } else {
      $("#dropzonePreview").attr("src", "").addClass("d-none");
      $("#dropzoneIcon").removeClass("d-none");
      $("#dropzoneText").text("Pilih foto");
      $("#dropzoneSubtext").text("Format JPG/PNG , maksimal 5MB");
    }
  }

  function updateKPI() {
    $("#totalMenuCount").text(products.length);
    var totalSell = 0;
    var totalBuy = 0;
    var criticalCount = 0;

    $.each(products, function (_, item) {
      totalSell += item.stock * item.sellPrice;
      totalBuy += item.stock * item.buyPrice;
      if (item.stock === 0) criticalCount++;
    });

    $("#kpiEstJual").text(formatRp(totalSell));
    $("#kpiLabaBersih").text("Laba bersih ~" + formatRp(totalSell - totalBuy));

    if (criticalCount === 0) {
      $("#kpiAmanValue").text("100% Siap");
      $("#kpiAmanDesc").html('<i class="bi bi-check-circle-fill"></i><span>Tidak ada stok kritis</span>');
    } else {
      $("#kpiAmanValue").text(criticalCount + " Habis");
      $("#kpiAmanDesc").html('<i class="bi bi-exclamation-circle-fill text-danger"></i><span class="text-danger">Ada stok kosong</span>');
    }
  }

  function renderProducts() {
    var $grid = $("#productGrid");
    if ($grid.length === 0) return;
    $grid.empty();

    var filtered = $.grep(products, function (item) {
      var matchCategory = activeCategory === "all" || item.category === activeCategory;
      var q = searchQuery.toLowerCase();
      var matchSearch =
        !q ||
        item.name.toLowerCase().indexOf(q) !== -1 ||
        item.category.toLowerCase().indexOf(q) !== -1 ||
        item.desc.toLowerCase().indexOf(q) !== -1;
      return matchCategory && matchSearch;
    });

    if (filtered.length === 0) {
      $("#emptyState").removeClass("d-none");
      return;
    }
    $("#emptyState").addClass("d-none");

    $.each(filtered, function (_, item) {
      var realIndex = products.indexOf(item);
      var pct = Math.min(100, Math.round((item.stock / (item.minStock || 1)) * 100));
      var statusText = item.stock > 0 ? "Tersedia" : "Habis";
      var dotClass = item.stock > 0 ? "" : "empty";

      var thumbContent = item.image
        ? '<img src="' + item.image + '" alt="' + item.name + '" onerror="this.style.display=\'none\';">'
        : '<div class="product-thumb-placeholder d-flex align-items-center justify-content-center"><i class="bi ' + item.icon + ' fs-1"></i></div>';

      var cardHtml =
        '<div class="col-12 col-sm-6 col-xl-3">' +
          '<div class="card border-0 rounded-4 custom-card h-100 p-3 d-flex flex-column justify-content-between">' +
            "<div>" +
              '<div class="product-thumb-box rounded-3 position-relative overflow-hidden mb-3">' +
                thumbContent +
                '<span class="badge rounded-pill badge-status position-absolute top-0 start-0 m-2 px-2 py-1 d-inline-flex align-items-center gap-1">' +
                  '<span class="status-dot ' + dotClass + ' rounded-circle d-inline-block"></span>' +
                  "<span>" + statusText + "</span>" +
                "</span>" +
                '<span class="badge rounded-3 badge-category position-absolute top-0 end-0 m-2 px-2 py-1">' + item.category + "</span>" +
              "</div>" +
              '<div class="d-flex align-items-center justify-content-between gap-2 mb-1">' +
                '<h2 class="h6 fw-bold text-dark-ink mb-0 d-flex align-items-center gap-1">' +
                  "<span>" + item.name + "</span>" +
                  '<i class="bi ' + item.icon + ' text-muted-teal small"></i>' +
                "</h2>" +
              "</div>" +
              '<p class="text-muted-teal small mb-3">' + item.desc + "</p>" +
              '<div class="stock-box rounded-3 p-2 mb-2">' +
                '<div class="d-flex justify-content-between align-items-center mb-1">' +
                  '<span class="text-muted-teal fw-bold">Stok: <strong class="text-dark-ink fw-bolder">' + item.stock + " " + item.unit + "</strong></span>" +
                  '<span class="text-dark-teal fw-semibold">Min: ' + item.minStock + "</span>" +
                "</div>" +
                '<div class="progress rounded-pill"><div class="progress-bar rounded-pill" style="width: ' + pct + '%"></div></div>' +
              "</div>" +
              '<div class="price-box rounded-3 p-2 mb-3 d-flex justify-content-between align-items-center">' +
                '<div><div class="text-muted-teal fw-bold" style="font-size: 10px;">Harga Beli</div><div class="fw-semibold text-dark-ink small">' + formatRp(item.buyPrice) + "</div></div>" +
                '<div class="text-end"><div class="text-dark-teal fw-semibold" style="font-size: 10px;">Harga Jual</div><div class="fw-bolder text-dark-teal fs-6">' + formatRp(item.sellPrice) + "</div></div>" +
              "</div>" +
            "</div>" +
            '<div class="d-flex gap-2">' +
              '<button type="button" class="btn btn-edit-soft rounded-3 flex-grow-1 py-2 d-inline-flex align-items-center justify-content-center gap-1 btn-edit" data-index="' + realIndex + '">' +
                '<i class="bi bi-pencil-square"></i><span>Ubah</span>' +
              "</button>" +
              '<button type="button" class="btn btn-delete-soft rounded-3 py-2 px-3 btn-delete" data-index="' + realIndex + '" title="Hapus Menu">' +
                '<i class="bi bi-trash3"></i>' +
              "</button>" +
            "</div>" +
          "</div>" +
        "</div>";

      $grid.append(cardHtml);
    });
  }

  // Filter kategori & pencarian
  $("#categoryFilters").on("click", ".filter-pill", function () {
    $("#categoryFilters .filter-pill").removeClass("active");
    $(this).addClass("active");
    activeCategory = $(this).data("category");
    renderProducts();
  });

  $("#searchProduct").on("input", function () {
    searchQuery = $(this).val();
    renderProducts();
  });

  // Upload foto di modal tambah/ubah
  $("#prodImageFile").on("change", function () {
    var file = this.files && this.files[0];
    if (!file) return;

    var maxBytes = 5 * 1024 * 1024;
    if (file.size > maxBytes) {
      alert("Ukuran foto maksimal 5MB.");
      $(this).val("");
      return;
    }

    var reader = new FileReader();
    reader.onload = function (evt) {
      uploadedImageData = evt.target.result;
      setDropzonePreview(uploadedImageData, file.name);
    };
    reader.readAsDataURL(file);
  });

  // Buka modal Tambah Menu
  $("#btnOpenAddModal").on("click", function () {
    $("#productModalLabel").text("Tambah Menu Baru");
    $("#productModalSubtitle").text("Masukkan detail menu untuk katalog Kantin Yuzki Mak Ti");
    $("#modalHeaderIcon").removeClass("bi-pencil-square").addClass("bi-plus-lg");
    $("#btnSubmitProduct span").text("Simpan Produk");
    $("#productForm")[0].reset();
    $("#editIndex").val("");
    $("#existingImageData").val("");
    uploadedImageData = "";
    setDropzonePreview("", "");
    productModal.show();
  });

  // Buka modal Ubah Menu
  $(document).on("click", ".btn-edit", function () {
    var idx = $(this).data("index");
    var item = products[idx];
    if (!item) return;

    $("#productModalLabel").text("Ubah Menu");
    $("#productModalSubtitle").text("Perbarui informasi menu pada katalog Kantin Yuzki Mak Ti");
    $("#modalHeaderIcon").removeClass("bi-plus-lg").addClass("bi-pencil-square");
    $("#btnSubmitProduct span").text("Simpan Perubahan");
    $("#productForm")[0].reset();
    $("#editIndex").val(idx);
    $("#existingImageData").val(item.image || "");
    uploadedImageData = "";

    $("#prodName").val(item.name);
    $("#prodCategory").val(item.category);
    $("#prodUnit").val(item.unit);
    $("#prodStock").val(item.stock);
    $("#prodMinStock").val(item.minStock);
    $("#prodBuyPrice").val(item.buyPrice);
    $("#prodSellPrice").val(item.sellPrice);
    $("#prodDesc").val(item.desc);

    if (item.image) {
      setDropzonePreview(item.image, "Foto menu saat ini");
    } else {
      setDropzonePreview("", "");
    }

    productModal.show();
  });

  // Submit Tambah / Ubah Menu
  $("#productForm").on("submit", function (e) {
    e.preventDefault();
    var idxVal = $("#editIndex").val();
    var category = $("#prodCategory").val() || "Makanan";
    var iconMap = {
      "Makanan": "bi-cup-hot",
      "Minuman": "bi-cup-straw",
      "Snack & Gorengan": "bi-basket2"
    };

    var finalImage = uploadedImageData || $("#existingImageData").val() || "";

    var payload = {
      name: $.trim($("#prodName").val()),
      category: category,
      icon: iconMap[category] || "bi-box-seam",
      unit: $.trim($("#prodUnit").val()) || "Porsi",
      stock: parseInt($("#prodStock").val(), 10) || 0,
      minStock: parseInt($("#prodMinStock").val(), 10) || 1,
      buyPrice: parseInt($("#prodBuyPrice").val(), 10) || 0,
      sellPrice: parseInt($("#prodSellPrice").val(), 10) || 0,
      desc: $.trim($("#prodDesc").val()) || "Menu kantin Yuzki Mak Ti.",
      image: finalImage
    };

    var isEdit = idxVal !== "";
    if (isEdit) {
      var idx = parseInt(idxVal, 10);
      products[idx] = $.extend({}, products[idx], payload);
    } else {
      products.push($.extend({ id: Date.now() }, payload));
    }

    updateKPI();
    renderProducts();
    productModal.hide();

    $("#productModal").one("hidden.bs.modal", function () {
      if (isEdit) {
        showSuccessModal("Perubahan tersimpan", "Data menu berhasil diperbarui.");
      } else {
        showSuccessModal("Produk tersimpan", "Produk berhasil disimpan.");
      }
    });
  });

  // Buka popup konfirmasi hapus
  $(document).on("click", ".btn-delete", function () {
    var idx = $(this).data("index");
    var target = products[idx];
    if (!target) return;

    pendingDeleteIndex = idx;
    var pct = Math.min(100, Math.round((target.stock / (target.minStock || 1)) * 100));
    var statusText = target.stock > 0 ? "Tersedia" : "Habis";

    var thumbHtml = target.image
      ? '<img src="' + target.image + '" alt="' + target.name + '" class="delete-thumb" onerror="this.style.display=\'none\';">'
      : '<div class="delete-thumb-placeholder"><i class="bi ' + target.icon + '"></i></div>';

    var previewHtml =
      '<div class="row g-3 align-items-start">' +
        '<div class="col-12 col-sm-auto text-center">' +
          '<div class="position-relative d-inline-block">' +
            thumbHtml +
            '<span class="delete-status-badge position-absolute bottom-0 start-50 translate-middle-x mb-1 d-inline-flex align-items-center gap-1">' +
              '<span class="delete-status-dot"></span>' +
              "<span>" + statusText + "</span>" +
            "</span>" +
          "</div>" +
        "</div>" +
        '<div class="col-12 col-sm">' +
          '<div class="row g-1 align-items-center mb-1">' +
            '<div class="col"><div class="delete-item-title text-truncate">' + target.name + "</div></div>" +
            '<div class="col-auto"><i class="bi bi-book text-dark-teal small"></i></div>' +
          "</div>" +
          '<div class="delete-item-desc mb-2">' + target.desc + "</div>" +
          '<div class="row g-1 align-items-center mb-1" style="font-size: 11px;">' +
            '<div class="col"><span class="text-muted-teal fw-semibold">Stok: <strong class="text-dark-ink fw-bold">' + target.stock + " " + target.unit + "</strong></span></div>" +
            '<div class="col-auto"><span class="text-dark-teal fw-bold">Min: ' + target.minStock + "</span></div>" +
          "</div>" +
          '<div class="delete-stock-bar">' +
            '<div class="delete-stock-fill" style="width: ' + pct + '%"></div>' +
          "</div>" +
        "</div>" +
      "</div>" +
      '<div class="delete-price-divider mt-3 pt-2">' +
        '<div class="row g-2 align-items-end">' +
          '<div class="col-6"><div style="font-size: 10px; color: #7a8b88; font-weight: 600;">Harga Beli</div><div class="fw-bold text-dark-ink small">' + formatRp(target.buyPrice) + "</div></div>" +
          '<div class="col-6 text-end"><div style="font-size: 10px; color: #7a8b88; font-weight: 600;">Harga Jual</div><div class="fw-bolder text-dark-teal fs-6">' + formatRp(target.sellPrice) + "</div></div>" +
        "</div>" +
      "</div>";

    $("#deletePreviewCard").html(previewHtml);
    deleteModal.show();
  });

  // Eksekusi hapus menu setelah klik "Ya, Hapus Menu"
  $("#btnConfirmDelete").on("click", function () {
    if (pendingDeleteIndex === null) return;
    var idx = pendingDeleteIndex;
    pendingDeleteIndex = null;

    products.splice(idx, 1);
    updateKPI();
    renderProducts();
    deleteModal.hide();

    $("#deleteConfirmModal").one("hidden.bs.modal", function () {
      showSuccessModal("Menu berhasil di hapus", "Menu berhasil dihapus.");
    });
  });

  // Jam & tanggal real-time (jika elemen tersedia)
  function updateClock() {
    var now = new Date();
    var hari = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
    var bulan = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
    var tglStr = hari[now.getDay()] + ", " + now.getDate() + " " + bulan[now.getMonth()] + " " + now.getFullYear();
    var jamStr = String(now.getHours()).padStart(2, "0") + ":" + String(now.getMinutes()).padStart(2, "0");

    if ($("#liveDate").length) $("#liveDate").text(tglStr);
    if ($("#liveClock").length) $("#liveClock").text(jamStr);
  }

  updateClock();
  setInterval(updateClock, 30000);

  updateKPI();
  renderProducts();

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
  
});