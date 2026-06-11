// قاعدة بيانات المكاتب الافتراضية الستة في البحرين
const staticOffices = [
    {
        id: "static-1",
        name: "مكتب النخبة الفاخر ببرج السيف",
        region: "ضاحية السيف",
        price: 850,
        space: 140,
        image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=600&q=80",
        features: ["إطلالة بحرية كاملة", "إنترنت فائق السرعة", "مواقف سيارات خاصة", "أمن 24/7"]
    },
    {
        id: "static-2",
        name: "مساحة عمل ريادة المشتركة",
        region: "المنامة",
        price: 180,
        space: 35,
        image: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=600&q=80",
        features: ["إنترنت مفتوح", "مشروبات مجانية", "مكتب مجهز بالكامل", "بيئة تفاعلية"]
    },
    {
        id: "static-3",
        name: "مقر الشركات بالمنطقة الدبلوماسية",
        region: "المنطقة الدبلوماسية",
        price: 1400,
        space: 220,
        image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=600&q=80",
        features: ["قاعة اجتماعات مجهزة", "استقبال وسكرتارية", "قريب من الخدمات الحكومية"]
    },
    {
        id: "static-4",
        name: "مكتب آفاق للأعمال الرقمية",
        region: "الجفير",
        price: 450,
        space: 85,
        image: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=600&q=80",
        features: ["مكيف مركزي", "شامل الكهرباء والإنترنت", "تصميم عصري مفتوح"]
    },
    {
        id: "static-5",
        name: "جناح الرفاع المالي الراقي",
        region: "الرفاع",
        price: 950,
        space: 180,
        image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=600&q=80",
        features: ["موقع استراتيجي هادئ", "مواقف متعددة للعملاء", "نظام مراقبة ذكي"]
    },
    {
        id: "static-6",
        name: "مكاتب الحد الاقتصادية الناشئة",
        region: "الحد",
        price: 280,
        space: 60,
        image: "https://images.unsplash.com/photo-1556761175-4b46a572b786?auto=format&fit=crop&w=600&q=80",
        features: ["قريب من ميناء خليفة", "سعر اقتصادي منافس", "مرونة عالية في التوسعة"]
    },
];

// دالة لجلب المكاتب المعتمدة (المعروضة) من لوحة التحكم ودمجها مع المكاتب الافتراضية
function getActiveOffices() {
    const formattedStatic = staticOffices.map(o => ({
        ...o,
        images: [o.image],
        phone: "39000000" // رقم افتراضي للمكاتب الستة الأساسية
    }));
    const dynamicOffices = JSON.parse(localStorage.getItem("all_properties") || "[]")
        .filter(p => p.status === "معروض")
        .map(p => ({
            id: p.id,
            name: `مساحة مكتبية مميزة في ${p.region}`,
            region: p.region,
            price: parseFloat(p.price),
            space: parseFloat(p.space),
            image: p.images[0] || "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=600&q=80",
            images: p.images,
            phone: p.phone,
            features: ["تواصل فوري", "مجهزة بالكامل", "سعر تنافسي"]
        }));
    return [...formattedStatic, ...dynamicOffices];
}

let offices = [];

// المتغيرات لحفظ فلتر البحث المحدد
let selectedRegions = [];
let minPriceValue = null;
let maxPriceValue = null;

// تشغيل شاشة البدء بمجرد تحميل الصفحة
document.addEventListener("DOMContentLoaded", () => {
    initSplash();
    // عرض الست صور الافتراضية فقط عند التحميل الأول
    offices = staticOffices.map(o => ({ ...o, id: o.id.toString() }));
    renderOffices(offices);
    initSearchLogic();
    setupScrollReveal();

    // إعداد مستمعي إغلاق مودال التفاصيل
    const closeDetailsBtn = document.getElementById("close-details-btn");
    const btnBackDetails = document.getElementById("btn-back-details");
    const detailsModal = document.getElementById("details-modal");

    if (closeDetailsBtn) closeDetailsBtn.addEventListener("click", closeDetailsModal);
    if (btnBackDetails) btnBackDetails.addEventListener("click", closeDetailsModal);
    if (detailsModal) {
        detailsModal.addEventListener("click", (e) => {
            if (e.target === detailsModal) closeDetailsModal();
        });
    }
});

// منطق شاشة البدء وانتقال الشعار
function initSplash() {
    // الانتظار 1.5 ثانية ثم نقل الشعار وتلاشي شاشة البدء
    setTimeout(() => {
        document.body.classList.add("loaded");
        
        // بعد انتهاء تأثير انتقال الشعار (حوالي 1.4 ثانية)، نجعل زر الاستكشاف ينبض
        const exploreBtn = document.getElementById("explore-btn");
        setTimeout(() => {
            if (exploreBtn) {
                exploreBtn.classList.add("arrived");
            }
        }, 1400);
    }, 1500);
}

// منطق تصفية وعرض المكاتب الـ 30 في الشبكة
function renderOffices(filteredList) {
    const grid = document.getElementById("office-grid");
    if (!grid) return;

    grid.innerHTML = "";

    if (filteredList.length === 0) {
        grid.innerHTML = `
            <div style="grid-column: 1 / -1; text-align: center; padding: 60px 20px; color: var(--text-muted);">
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" style="margin-bottom: 15px; opacity: 0.5;">
                    <circle cx="11" cy="11" r="8"></circle>
                    <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                </svg>
                <h3 style="font-size: 20px; margin-bottom: 8px; color: var(--text-light);">لم نجد أي مكاتب مطابقة للمواصفات</h3>
                <p style="font-size: 14px;">يرجى تجربة نطاق أسعار أوسع أو تحديد مناطق أخرى.</p>
            </div>
        `;
        return;
    }

    filteredList.forEach((office) => {
        const card = document.createElement("div");
        card.className = "office-card";
        card.setAttribute("data-id", office.id);
        
        // لا تفتح التفاصيل للصور الستة الأساسية (التي تبدأ بـ static)
        // بل تفعل وتفتح فقط للعقارات الديناميكية المضافة من المشرف
        if (office.id && !office.id.toString().startsWith("static")) {
            card.addEventListener("click", () => openDetailsModal(office));
            card.style.cursor = "pointer";
        } else {
            card.style.cursor = "default";
        }

        card.innerHTML = `
            <div class="card-img-container">
                <img src="${office.image}" alt="${office.name}" class="card-img" loading="lazy">
            </div>
        `;

        grid.appendChild(card);
    });

    // إعادة تفعيل تأثير الظهور التدريجي للشبكة بعد التصفية
    setTimeout(() => {
        setupScrollReveal();
    }, 100);
}

// تأثير الظهور التدريجي للعناصر مع التمرير (Scroll Reveal)
function setupScrollReveal() {
    const reveals = document.querySelectorAll(".office-card, .gallery-section-title");
    
    // إعداد الـ Intersection Observer ليكون سريع ومستجيب فور دخول العنصر للشاشة
    const observerOptions = {
        root: null,
        rootMargin: "100px 0px", // يظهر قبل دخوله بـ 100 بكسل لتجربة مستخدم سريعة
        threshold: 0.01
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("reveal-active");
                observer.unobserve(entry.target); // إزالة الملاحظة بعد تفعيل الحركة مرة واحدة لجمالية الأداء
            }
        });
    }, observerOptions);

    reveals.forEach(element => {
        observer.observe(element);
    });
}

// منطق البحث والتحقق من المدخلات لتغيير لون زر البحث
function initSearchLogic() {
    const exploreBtn = document.getElementById("explore-btn");
    const searchModal = document.getElementById("search-modal");
    const closeModalBtn = document.getElementById("close-modal-btn");
    const minPriceInput = document.getElementById("min-price");
    const maxPriceInput = document.getElementById("max-price");
    const searchSubmitBtn = document.getElementById("search-submit-btn");
    const clearFiltersBtn = document.getElementById("clear-filters-btn");

    // عناصر القائمة المنسدلة المخصصة للمناطق
    const dropdownTrigger = document.getElementById("dropdown-trigger");
    const regionDropdown = document.getElementById("region-dropdown");
    const dropdownCheckboxes = document.querySelectorAll(".region-checkbox");
    const triggerText = document.getElementById("trigger-text");

    // فتح شاشة البحث
    if (exploreBtn) {
        exploreBtn.addEventListener("click", () => {
            searchModal.classList.add("active");
            document.body.style.overflow = "hidden"; // منع سكرول الخلفية عند فتح المودال
        });
    }

    // إغلاق شاشة البحث
    if (closeModalBtn) {
        closeModalBtn.addEventListener("click", closeSearchModal);
    }

    // النقر خارج البطاقة لإغلاق المودال
    if (searchModal) {
        searchModal.addEventListener("click", (e) => {
            if (e.target === searchModal) {
                closeSearchModal();
            }
        });
    }

    function closeSearchModal() {
        searchModal.classList.remove("active");
        regionDropdown.classList.remove("open"); // إغلاق المنسدلة عند إغلاق المودال
        document.body.style.overflow = ""; // إعادة تفعيل سكرول الخلفية
    }

    // فتح وإغلاق القائمة المنسدلة للمناطق
    if (dropdownTrigger) {
        dropdownTrigger.addEventListener("click", (e) => {
            e.stopPropagation();
            regionDropdown.classList.toggle("open");
        });
    }

    // إغلاق القائمة المنسدلة عند النقر خارجها
    document.addEventListener("click", (e) => {
        if (regionDropdown && !regionDropdown.contains(e.target)) {
            regionDropdown.classList.remove("open");
        }
    });

    // التعامل مع اختيار الخيارات في القائمة المنسدلة
    dropdownCheckboxes.forEach(checkbox => {
        checkbox.addEventListener("change", () => {
            selectedRegions = [];
            dropdownCheckboxes.forEach(cb => {
                if (cb.checked) {
                    selectedRegions.push(cb.value);
                }
            });

            // تحديث نص الزر
            if (selectedRegions.length > 0) {
                triggerText.textContent = selectedRegions.join("، ");
            } else {
                triggerText.textContent = "اختر المناطق...";
            }

            validateForm();
        });
    });

    // مراقبة قيم المدخلات الرقمية للأسعار
    minPriceInput.addEventListener("input", (e) => {
        minPriceValue = e.target.value.trim() !== "" ? parseFloat(e.target.value) : null;
        validateForm();
    });

    maxPriceInput.addEventListener("input", (e) => {
        maxPriceValue = e.target.value.trim() !== "" ? parseFloat(e.target.value) : null;
        validateForm();
    });

    // دالة التحقق لتغيير حالة ولون زر البحث
    function validateForm() {
        const isRegionSelected = selectedRegions.length > 0;
        const isMinPriceValid = minPriceValue !== null && !isNaN(minPriceValue) && minPriceValue >= 0;
        const isMaxPriceValid = maxPriceValue !== null && !isNaN(maxPriceValue) && maxPriceValue > 0;
        const isPriceRangeValid = isMinPriceValid && isMaxPriceValid && maxPriceValue >= minPriceValue;

        if (isRegionSelected && isPriceRangeValid) {
            searchSubmitBtn.classList.add("active");
            searchSubmitBtn.removeAttribute("disabled");
        } else {
            searchSubmitBtn.classList.remove("active");
            searchSubmitBtn.setAttribute("disabled", "true");
        }
    }

    // النقر على زر البحث وتنفيذ التصفية
    searchSubmitBtn.addEventListener("click", (e) => {
        e.preventDefault();
        if (searchSubmitBtn.hasAttribute("disabled")) return;
        performSearch();
        closeSearchModal();
    });

    // منطق إلغاء التصفية وإعادة عرض كافة الصور
    if (clearFiltersBtn) {
        clearFiltersBtn.addEventListener("click", resetAllFilters);
    }
}

// دالة تصفية المكاتب الفعلية وعرض النتائج
function performSearch() {
    // جلب جميع العقارات المتاحة (الافتراضية + المضافة المعتمدة من الأدمن) للبحث فيهم
    const allAvailable = getActiveOffices();
    const filtered = allAvailable.filter(office => {
        const regionMatch = selectedRegions.includes(office.region);
        const priceMatch = office.price >= minPriceValue && office.price <= maxPriceValue;
        return regionMatch && priceMatch;
    });

    renderOffices(filtered);

    const filterBar = document.getElementById("active-filters-bar");
    const filterInfo = document.getElementById("filters-info-text");
    if (filterBar && filterInfo) {
        filterBar.style.display = "flex";
        filterInfo.textContent = `تم تصفية النتائج لـ: مناطق (${selectedRegions.join("، ")}) | سعر يتراوح بين (${minPriceValue} - ${maxPriceValue} د.ب) | العثور على ${filtered.length} مكتب`;
    }

    showToast(`تم العثور على ${filtered.length} مكتب يطابق خيارات البحث الخاصة بك.`);

    const targetSection = document.getElementById("gallery-title");
    if (targetSection) {
        setTimeout(() => {
            targetSection.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 300);
    }
}

// إعادة تصفير الفلاتر وعرض الـ 30 صورة مجدداً
function resetAllFilters() {
    selectedRegions = [];
    minPriceValue = null;
    maxPriceValue = null;

    // تصفير واجهة المودال بصرياً
    document.querySelectorAll(".region-checkbox").forEach(cb => cb.checked = false);
    const triggerText = document.getElementById("trigger-text");
    if (triggerText) triggerText.textContent = "اختر المناطق...";
    
    document.getElementById("min-price").value = "";
    document.getElementById("max-price").value = "";
    
    const searchSubmitBtn = document.getElementById("search-submit-btn");
    searchSubmitBtn.classList.remove("active");
    searchSubmitBtn.setAttribute("disabled", "true");

    const filterBar = document.getElementById("active-filters-bar");
    if (filterBar) {
        filterBar.style.display = "none";
    }

    // إعادة عرض المكاتب الستة الأساسية فقط عند إلغاء الفلترة
    offices = staticOffices.map(o => ({ ...o, id: o.id.toString() }));
    renderOffices(offices);
    showToast("تم إلغاء التصفية وعرض كافة الخيارات المتاحة.");
}

// دالة لإظهار رسائل التنبيه الذكية (Toast) أسفل الشاشة
function showToast(message) {
    const toast = document.getElementById("toast-message");
    const textNode = document.getElementById("toast-text");
    if (!toast || !textNode) return;

    textNode.textContent = message;
    toast.classList.add("show");

    // إخفاء بعد 4 ثوانٍ
    setTimeout(() => {
        toast.classList.remove("show");
    }, 4000);
}

// 5. منطق فتح تفاصيل ومعلومات العقار (للبلد المضيف الأول)
let currentActiveOffice = null;
let currentImageIndex = 0;

function openDetailsModal(office) {
    currentActiveOffice = office;
    currentImageIndex = 0;

    const modal = document.getElementById("details-modal");
    if (!modal) return;

    // تعبئة البيانات
    document.getElementById("detail-region").textContent = office.region;
    document.getElementById("detail-space").textContent = `${office.space} م²`;
    document.getElementById("detail-price").textContent = `${office.price} دينار بحريني`;

    // رابط الواتساب بالتفاصيل المجهزة
    const whatsappLink = getWhatsAppLink(office.phone || "39000000", office.region, office.space);
    const btnWhatsapp = document.getElementById("btn-whatsapp");
    if (btnWhatsapp) btnWhatsapp.setAttribute("href", whatsappLink);

    // معرض الصور
    buildModalGallery(office.images || [office.image]);

    // عرض المودال
    modal.classList.add("active");
    document.body.style.overflow = "hidden";
}

function buildModalGallery(images) {
    const galleryContainer = document.getElementById("modal-gallery");
    if (!galleryContainer) return;

    galleryContainer.innerHTML = "";

    if (!images || images.length === 0) {
        galleryContainer.innerHTML = `<img src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=600&q=80" class="modal-gallery-img active">`;
        return;
    }

    images.forEach((imgSrc, idx) => {
        const img = document.createElement("img");
        img.src = imgSrc;
        img.className = `modal-gallery-img ${idx === 0 ? 'active' : ''}`;
        img.setAttribute("data-index", idx);
        galleryContainer.appendChild(img);
    });

    if (images.length > 1) {
        const prevBtn = document.createElement("button");
        prevBtn.className = "gallery-nav-btn prev";
        prevBtn.innerHTML = "&#10095;";
        prevBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            slideGallery(-1);
        });

        const nextBtn = document.createElement("button");
        nextBtn.className = "gallery-nav-btn next";
        nextBtn.innerHTML = "&#10094;";
        nextBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            slideGallery(1);
        });

        galleryContainer.appendChild(prevBtn);
        galleryContainer.appendChild(nextBtn);

        const dotsContainer = document.createElement("div");
        dotsContainer.className = "gallery-dots";
        images.forEach((_, idx) => {
            const dot = document.createElement("span");
            dot.className = `gallery-dot ${idx === 0 ? 'active' : ''}`;
            dot.addEventListener("click", (e) => {
                e.stopPropagation();
                showImage(idx);
            });
            dotsContainer.appendChild(dot);
        });
        galleryContainer.appendChild(dotsContainer);
    }
}

function slideGallery(direction) {
    const images = document.querySelectorAll(".modal-gallery-img");
    if (images.length <= 1) return;

    let newIndex = currentImageIndex + direction;
    if (newIndex >= images.length) newIndex = 0;
    if (newIndex < 0) newIndex = images.length - 1;

    showImage(newIndex);
}

function showImage(index) {
    currentImageIndex = index;
    const images = document.querySelectorAll(".modal-gallery-img");
    const dots = document.querySelectorAll(".gallery-dot");

    images.forEach(img => img.classList.remove("active"));
    dots.forEach(dot => dot.classList.remove("active"));

    const targetImg = document.querySelector(`.modal-gallery-img[data-index="${index}"]`);
    if (targetImg) targetImg.classList.add("active");

    if (dots[index]) dots[index].classList.add("active");
}

function closeDetailsModal() {
    const modal = document.getElementById("details-modal");
    if (modal) modal.classList.remove("active");
    document.body.style.overflow = "";
    currentActiveOffice = null;
}

function getWhatsAppLink(phone, region, space) {
    let cleanPhone = phone.toString().replace(/\D/g, "");
    if (cleanPhone.startsWith("00")) cleanPhone = cleanPhone.substring(2);
    if (!cleanPhone.startsWith("973") && cleanPhone.length === 8) {
        cleanPhone = "973" + cleanPhone;
    }
    const message = encodeURIComponent(`السلام عليكم، أتواصل معك بخصوص الاستفسار عن المكتب المعروض في منطقة (${region}) بمساحة (${space} م²).`);
    return `https://api.whatsapp.com/send?phone=${cleanPhone}&text=${message}`;
}
