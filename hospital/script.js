(() => {
  "use strict";

  const whatsappUrl = "https://wa.me/994514300315";
  const departments = {
    "Kardiologiya şöbəsi": {
      image: "./img/cardiology.jpg",
      alt: "Kardiologiya şöbəsində ürək-damar müayinəsi üçün angioqrafiya avadanlığı",
      kicker: "Ürək-damar sağlamlığı",
      description: "Ürək-damar sağlamlığınızla bağlı müayinə və həkim məsləhəti üçün kardiologiya şöbəmizə müraciət edə bilərsiniz. Müayinə planı həkim tərəfindən fərdi müəyyən olunur.",
      preparation: "Əvvəlki müayinə nəticələriniz və istifadə etdiyiniz dərmanların siyahısı varsa, özünüzlə gətirin. Müayinədən əvvəl ac qalmağın lazım olub-olmadığını qeydiyyat zamanı dəqiqləşdirin."
    },
    "Poliklinika və Terapiya": {
      image: "./img/images%20(1).jpg",
      alt: "Poliklinikada müayinə üçün hazırlanmış təmiz və işıqlı otaq",
      kicker: "Gündəlik tibbi xidmət",
      description: "İlkin müayinə, ümumi sağlamlıqla bağlı suallar və uyğun ixtisaslı həkimə yönləndirmə üçün poliklinika və terapiya xidmətlərimizdən yararlana bilərsiniz.",
      preparation: "Şəxsiyyət vəsiqənizi, varsa əvvəlki analiz və müayinə nəticələrinizi gətirin. Qəbul vaxtını əvvəlcədən WhatsApp vasitəsilə dəqiqləşdirin."
    },
    "Təcili yardım": {
      image: "./img/images%20(1).jpg",
      alt: "Təcili tibbi yardım üçün müayinə otağı",
      kicker: "Gecə-gündüz yanınızda",
      description: "Təcili tibbi yardım xidməti barədə məlumat və qəbul qaydalarını dəqiqləşdirmək üçün bizimlə əlaqə saxlayın.",
      preparation: "Təcili və həyati təhlükə yaradan vəziyyətdə WhatsApp cavabını gözləməyin; yerli təcili tibbi yardım xidmətinə müraciət edin."
    },
    "Ümumi cərrahiyyə və Anesteziologiya": {
      image: "./img/images%20(2).jpg",
      alt: "Ümumi cərrahiyyə üçün steril əməliyyat otağı",
      kicker: "Cərrahi xidmət",
      description: "Cərrahi qiymətləndirmə və əməliyyata hazırlıq həkim konsultasiyası, müayinələr və pasiyentin vəziyyətinin nəzərdən keçirilməsi əsasında aparılır.",
      preparation: "Mövcud analiz və görüntüləmə nəticələrinizi, allergiya və istifadə etdiyiniz dərmanlar barədə məlumatı hazırlayın. Ac qalmaq və dərman qəbulu ilə bağlı yalnız həkimin göstərişinə əməl edin."
    },
    "Doğum şöbəsi": {
      image: "./img/images%20(4).jpg",
      alt: "Ana və körpənin təhlükəsiz qayğısı üçün doğum və neonatal otaq",
      kicker: "Yeni həyata qayğı",
      description: "Hamiləliyin izlənməsi, doğuşa hazırlıq və doğum şöbəsinin imkanları barədə ətraflı məlumat üçün bizimlə əlaqə saxlayın.",
      preparation: "Hamiləlik kartınızı və əvvəlki müayinə nəticələrinizi hazır saxlayın. Doğuş planı və qəbul vaxtı barədə həkiminizlə əvvəlcədən məsləhətləşin."
    },
    "Pediatriya və Neonatologiya": {
      image: "./img/images%20(5).jpg",
      alt: "Yenidoğulmuş körpələr üçün neonatal küvəz və tibbi avadanlıq",
      kicker: "Balacalar üçün xüsusi diqqət",
      description: "Uşaqların və yenidoğulmuşların sağlamlığı ilə bağlı pediatr və neonatoloq məsləhəti üçün müraciət edə bilərsiniz.",
      preparation: "Uşağın əvvəlki müayinə sənədlərini, peyvənd kartını və istifadə etdiyi dərmanların adını götürün. Körpənin yaşı və müraciət səbəbini qeydiyyat zamanı bildirin."
    },
    "Gündüz stasionarı və Reabilitasiya": {
      image: "./img/images%20(8).jpg",
      alt: "Gündüz stasionarında rahat müalicə və bərpa kresloları",
      kicker: "Rahat bərpa prosesi",
      description: "Həkim tərəfindən təyin olunan gündüz müalicəsi və reabilitasiya xidmətləri barədə məlumatı pasiyentin ehtiyacına uyğun əldə edin.",
      preparation: "Müalicə planınızı və həkim göndərişini, varsa əvvəlki müayinə nəticələrini gətirin. Qəbul və müalicə müddətini əvvəlcədən dəqiqləşdirin."
    },
    "Diaqnostika, Radiologiya və Ginekologiya": {
      image: "./img/images%20(9).jpg",
      alt: "Diaqnostika və ginekoloji müayinə zamanı ultrasəs müayinəsi",
      kicker: "Dəqiq görüntüləmə",
      description: "Diaqnostik müayinə, radiologiya və ginekoloji xidmətlər üçün həkim məsləhəti və qeydiyyat məlumatı əldə edə bilərsiniz.",
      preparation: "Müayinənin növündən asılı olaraq hazırlıq qaydası dəyişə bilər. Qəbuldan əvvəl konkret müayinə üçün lazım olan hazırlığı WhatsApp-da dəqiqləşdirin."
    }
  };

  const menuToggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector("#primary-nav");
  menuToggle.addEventListener("click", () => {
    const expanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!expanded));
    nav.classList.toggle("is-open", !expanded);
  });
  nav.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      nav.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
    }
  });

  document.querySelectorAll("[data-wa]").forEach((link) => {
    link.href = `${whatsappUrl}?text=${encodeURIComponent(link.dataset.wa)}`;
  });

  const cards = [...document.querySelectorAll(".department-card")];
  document.querySelectorAll(".filter-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      const filter = chip.dataset.filter;
      document.querySelectorAll(".filter-chip").forEach((item) => {
        const active = item === chip;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-pressed", String(active));
      });
      cards.forEach((card) => {
        card.hidden = filter !== "all" && card.dataset.category !== filter;
      });
    });
  });

  const dialog = document.querySelector("#department-dialog");
  let activeDepartmentMessage = "";
  if (dialog) {
    const dialogImage = document.querySelector("#dialog-image");
    const dialogTitle = document.querySelector("#dialog-title");
    const dialogBook = document.querySelector("#dialog-book");

    document.querySelectorAll("[data-department]").forEach((button) => {
      button.addEventListener("click", () => {
        const name = button.dataset.department;
        const details = departments[name];
        if (!details) return;
        dialogImage.src = details.image;
        dialogImage.alt = details.alt;
        document.querySelector("#dialog-kicker").textContent = details.kicker;
        dialogTitle.textContent = name;
        document.querySelector("#dialog-description").textContent = details.description;
        document.querySelector("#dialog-preparation").textContent = details.preparation;
        activeDepartmentMessage = `Salam, Adonis Hospital-da ${name} üzrə qəbul üçün qeydiyyatdan keçmək istəyirəm. Zəhmət olmasa, uyğun vaxt və hazırlıq qaydası barədə məlumat verin.`;
        dialogBook.href = `${whatsappUrl}?text=${encodeURIComponent(activeDepartmentMessage)}`;
        dialog.showModal();
        document.body.classList.add("dialog-open");
      });
    });

    const closeDialog = () => {
      dialog.close();
      document.body.classList.remove("dialog-open");
    };
    dialog.querySelectorAll(".dialog-close").forEach((button) => button.addEventListener("click", closeDialog));
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) closeDialog();
    });
    dialog.addEventListener("close", () => document.body.classList.remove("dialog-open"));
  }

  const techContent = {
    robotic: {
      description: "Robotik sistem cərraha mürəkkəb hərəkətləri yüksək dəqiqliklə idarə etməyə imkan verir. Kiçik kəsiklər uyğun hallarda daha rahat bərpa prosesinə şərait yarada bilər.",
      benefit: "Kiçik kəsiklər və gündəlik həyata daha rahat qayıdış imkanı*",
      caption: "Robotik cərrahiyyə sistemləri",
      mainImage: "./img/images%20(6).jpg",
      mainAlt: "Robotik cərrahiyyə sistemi ilə əməliyyat otağında çalışan tibb komandası",
      insetImage: "./img/images%20(7).jpg",
      insetAlt: "Müasir əməliyyat otağında robotik cərrahiyyə avadanlığı",
      tab: "tab-robotic",
      count: "01 / 02"
    },
    cardiac: {
      description: "Angioqrafiya damarların vəziyyətini görüntüləməyə kömək edən müayinə üsuludur. Həkim nəticələrə əsasən əlavə müayinəyə və ya müalicəyə ehtiyac olub-olmadığını izah edir.",
      benefit: "Damarların vəziyyəti barədə daha aydın məlumat və hədəfli həkim məsləhəti",
      caption: "Ürək-damar diaqnostikası",
      mainImage: "./img/cardiology.jpg",
      mainAlt: "Ürək-damar müayinəsi üçün angioqrafiya avadanlığı",
      insetImage: "./img/images%20(7).jpg",
      insetAlt: "Müasir əməliyyat otağında tibbi avadanlıq",
      tab: "tab-cardiac",
      count: "02 / 02"
    }
  };
  const techTabs = [...document.querySelectorAll(".tech-tab")];
  const techDescription = document.querySelector("#tech-description");
  const techBenefit = document.querySelector("#tech-benefit");
  const techCaption = document.querySelector("#tech-image-caption");
  const techMainImage = document.querySelector(".tech-image-main");
  const techInsetImage = document.querySelector(".tech-image-inset");
  const techPanel = document.querySelector("#tech-panel");
  const techCount = document.querySelector(".caption-count");
  techTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const content = techContent[tab.dataset.tech];
      if (!content) return;
      techTabs.forEach((item) => {
        const selected = item === tab;
        item.classList.toggle("is-active", selected);
        item.setAttribute("aria-selected", String(selected));
        item.tabIndex = selected ? 0 : -1;
      });
      techPanel.setAttribute("aria-labelledby", content.tab);
      techDescription.textContent = content.description;
      techBenefit.textContent = content.benefit;
      techCaption.textContent = content.caption;
      techMainImage.src = content.mainImage;
      techMainImage.alt = content.mainAlt;
      techInsetImage.src = content.insetImage;
      techInsetImage.alt = content.insetAlt;
      techCount.textContent = content.count;
    });
  });
  techTabs.forEach((tab, index, tabs) => {
    tab.addEventListener("keydown", (event) => {
      if (!["ArrowLeft", "ArrowRight"].includes(event.key)) return;
      event.preventDefault();
      const direction = event.key === "ArrowRight" ? 1 : -1;
      tabs[(index + direction + tabs.length) % tabs.length].click();
      tabs[(index + direction + tabs.length) % tabs.length].focus();
    });
  });

  const form = document.querySelector("#appointment-form");
  if (form) {
    const dateField = form.elements.namedItem("preferredDate");
    const datePicker = form.querySelector(".date-picker-field");
    const calendar = form.querySelector("#appointment-calendar");
    const calendarDays = form.querySelector("#calendar-days");
    const calendarMonthLabel = form.querySelector("#calendar-month-year");
    const previousMonthButton = form.querySelector("[data-calendar-prev]");
    const nextMonthButton = form.querySelector("[data-calendar-next]");
    const calendarToggle = form.querySelector(".calendar-toggle");
    const timeSlots = form.querySelector("#time-slots");
    const timeSlotStatus = form.querySelector("#time-slot-status");
    const selectedTimeLabel = form.querySelector("#selected-time");
    const monthNames = [
      "Yanvar", "Fevral", "Mart", "Aprel", "May", "İyun",
      "İyul", "Avqust", "Sentyabr", "Oktyabr", "Noyabr", "Dekabr"
    ];
    let displayedMonth = new Date();
    displayedMonth.setDate(1);
    const localDateValue = (date) => {
      const year = date.getFullYear();
      const month = String(date.getMonth() + 1).padStart(2, "0");
      const day = String(date.getDate()).padStart(2, "0");
      return `${year}-${month}-${day}`;
    };
    const getFirstAvailableDate = () => {
      const nextMinute = new Date();
      nextMinute.setSeconds(0, 0);
      nextMinute.setMinutes(nextMinute.getMinutes() + 1);
      return localDateValue(nextMinute);
    };
    const getAvailableTimeSlots = (date) => {
      if (!date) return [];
      const now = new Date();
      const slots = [];
      for (let hour = 9; hour < 17; hour += 1) {
        for (let minute = 0; minute <= 30; minute += 30) {
          const value = `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;
          if (new Date(`${date}T${value}`) > now) slots.push(value);
        }
      }
      return slots;
    };
    const renderTimeSlots = (preserveSelection) => {
      const checkedOption = form.querySelector('input[name="preferredTime"]:checked');
      const previousSelection = preserveSelection && checkedOption ? checkedOption.value : "";
      const selectedDate = dateField.dataset.isoDate || "";
      const availableSlots = getAvailableTimeSlots(selectedDate);
      timeSlots.replaceChildren();
      const selection = availableSlots.includes(previousSelection) ? previousSelection : "";

      if (!selectedDate) {
        timeSlotStatus.textContent = "Əvvəlcə təqvimdən tarix seçin.";
      } else if (!availableSlots.length) {
        timeSlotStatus.textContent = "Bu tarix üçün boş qəbul saatı qalmayıb. Başqa tarix seçin.";
      } else {
        timeSlotStatus.textContent = selection ? `${selection} saatı seçildi.` : "Sizə uyğun saatı seçin.";
      }

      selectedTimeLabel.textContent = selection || "Saat seçin";
      availableSlots.forEach((value) => {
        const label = document.createElement("label");
        label.className = "time-slot-option";
        const input = document.createElement("input");
        input.type = "radio";
        input.name = "preferredTime";
        input.value = value;
        input.required = true;
        input.checked = value === selection;
        const text = document.createElement("span");
        text.textContent = value;
        label.append(input, text);
        input.addEventListener("change", () => {
          selectedTimeLabel.textContent = value;
          timeSlotStatus.textContent = `${value} saatı seçildi.`;
        });
        timeSlots.append(label);
      });
    };
    const refreshTimeSlots = () => {
      const currentOptions = [...timeSlots.querySelectorAll('input[name="preferredTime"]')]
        .map((option) => option.value)
        .join(",");
      const availableOptions = getAvailableTimeSlots(dateField.dataset.isoDate || "").join(",");
      if (currentOptions !== availableOptions) renderTimeSlots(true);
      updateDateTimeConstraints();
    };
    const updateDateTimeConstraints = () => {
      const now = new Date();
      const today = localDateValue(now);
      const selectedDate = dateField.dataset.isoDate || "";
      const firstAvailableDate = getFirstAvailableDate();
      const availableSlots = getAvailableTimeSlots(selectedDate);

      dateField.setCustomValidity(
        !selectedDate
          ? "Təqvimdən tarix seçin."
          : selectedDate < firstAvailableDate
            ? selectedDate < today
              ? "Keçmiş tarix seçmək olmaz."
              : "Bu tarix üçün gələcək saat qalmayıb."
            : !availableSlots.length
              ? "Bu tarix üçün boş qəbul saatı qalmayıb. Başqa tarix seçin."
            : ""
      );
    };
    const renderCalendar = () => {
      const firstAvailableDate = getFirstAvailableDate();
      const minDate = new Date(`${firstAvailableDate}T00:00:00`);
      const monthIndex = displayedMonth.getFullYear() * 12 + displayedMonth.getMonth();
      const minMonthIndex = minDate.getFullYear() * 12 + minDate.getMonth();
      const year = displayedMonth.getFullYear();
      const month = displayedMonth.getMonth();
      const firstWeekday = (new Date(year, month, 1).getDay() + 6) % 7;
      const daysInMonth = new Date(year, month + 1, 0).getDate();
      const today = localDateValue(new Date());
      const selectedDate = dateField.dataset.isoDate || "";

      calendarMonthLabel.textContent = `${monthNames[month]} ${year}`;
      previousMonthButton.disabled = monthIndex <= minMonthIndex;
      calendarDays.replaceChildren();
      for (let blank = 0; blank < firstWeekday; blank += 1) {
        const emptyCell = document.createElement("span");
        emptyCell.className = "calendar-empty";
        emptyCell.setAttribute("aria-hidden", "true");
        calendarDays.append(emptyCell);
      }
      for (let day = 1; day <= daysInMonth; day += 1) {
        const date = new Date(year, month, day);
        const isoDate = localDateValue(date);
        const dayButton = document.createElement("button");
        dayButton.type = "button";
        dayButton.textContent = String(day);
        dayButton.setAttribute("aria-label", `${day} ${monthNames[month]} ${year}`);
        dayButton.setAttribute("aria-pressed", String(isoDate === selectedDate));
        if (isoDate === today) dayButton.classList.add("is-today");
        if (isoDate === selectedDate) dayButton.classList.add("is-selected");
        dayButton.disabled = isoDate < firstAvailableDate;
        dayButton.addEventListener("click", () => {
          if (isoDate < getFirstAvailableDate()) return;
          dateField.dataset.isoDate = isoDate;
          dateField.value = `${String(day).padStart(2, "0")}.${String(month + 1).padStart(2, "0")}.${year}`;
          closeCalendar();
          renderTimeSlots(false);
          updateDateTimeConstraints();
        });
        calendarDays.append(dayButton);
      }
    };
    const openCalendar = () => {
      const selectedDate = dateField.dataset.isoDate;
      const initialDate = selectedDate && selectedDate >= getFirstAvailableDate()
        ? new Date(`${selectedDate}T00:00:00`)
        : new Date();
      displayedMonth = new Date(initialDate.getFullYear(), initialDate.getMonth(), 1);
      calendar.hidden = false;
      dateField.setAttribute("aria-expanded", "true");
      renderCalendar();
    };
    const closeCalendar = (restoreFocus) => {
      calendar.hidden = true;
      dateField.setAttribute("aria-expanded", "false");
      if (restoreFocus) dateField.focus();
    };
    const buildAppointmentMessage = () => {
      const data = new FormData(form);
      const name = String(data.get("patientName") || "").trim();
      const department = String(data.get("department") || "").trim();
      const date = dateField.dataset.isoDate || "";
      const time = String(data.get("preferredTime") || "").trim();
      const note = String(data.get("note") || "").trim();
      const [year, month, day] = date.split("-");
      const formattedDate = date ? `${day}.${month}.${year}` : "";
      const lines = [
        "Salam, Adonis Hospital-da qəbul üçün qeydiyyatdan keçmək istəyirəm.",
        `Pasiyentin adı, soyadı: ${name || "qeyd edilməyib"}`,
        `Şöbə: ${department || "seçilməyib"}`,
        `Uyğun gün və saat: ${formattedDate && time ? `${formattedDate}, saat ${time}` : "dəqiqləşdiriləcək"}`
      ];
      if (note) lines.push(`Qeyd: ${note}`);
      lines.push("Zəhmət olmasa, müraciətimlə bağlı məlumat verin.");
      return lines.join("\n");
    };
    previousMonthButton.addEventListener("click", () => {
      displayedMonth.setMonth(displayedMonth.getMonth() - 1);
      renderCalendar();
    });
    nextMonthButton.addEventListener("click", () => {
      displayedMonth.setMonth(displayedMonth.getMonth() + 1);
      renderCalendar();
    });
    dateField.addEventListener("click", openCalendar);
    dateField.addEventListener("keydown", (event) => {
      if (["ArrowDown", "Enter", " "].includes(event.key)) {
        event.preventDefault();
        openCalendar();
      } else if (event.key === "Escape" && !calendar.hidden) {
        closeCalendar(true);
      }
    });
    calendarToggle.addEventListener("click", openCalendar);
    document.addEventListener("click", (event) => {
      if (!datePicker.contains(event.target) && !calendar.hidden) closeCalendar();
    });
    renderTimeSlots(false);
    updateDateTimeConstraints();
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      refreshTimeSlots();
      updateDateTimeConstraints();
      if (!form.reportValidity()) return;
      window.open(`${whatsappUrl}?text=${encodeURIComponent(buildAppointmentMessage())}`, "_blank", "noopener,noreferrer");
    });
    window.setInterval(refreshTimeSlots, 30_000);
  }
  const year = String(new Date().getFullYear());
  document.querySelectorAll("#current-year, [data-current-year]").forEach((element) => {
    element.textContent = year;
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && nav.classList.contains("is-open")) {
      nav.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.focus();
    }
  });
})();
