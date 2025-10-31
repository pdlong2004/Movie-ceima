// header__search-movie

function attachSearchEvents() {
  const searchBtn = document.querySelector(".js-search");
  const searchBox = document.querySelector(".js-search-movie");
  const overlay   = document.querySelector(".js-overlay");

  if (searchBtn && searchBox && overlay) {
    searchBtn.addEventListener("click", () => {
      searchBox.classList.toggle("active");
      console.log("Click search");
    });

    overlay.addEventListener("click", () => {
      searchBox.classList.remove("active");
      console.log("Click overlay");
    });
  } else {
    console.warn("Không tìm thấy phần tử search trong DOM!");
  }
}

document.addEventListener("DOMContentLoaded", includeHTML);






//trailer-movie

const playBtns = document.querySelectorAll('.btn-play');
const closeBtns = document.querySelectorAll('.js-close');

playBtns.forEach(btn => {
  btn.addEventListener('click', function(e) {
    e.preventDefault();
    e.stopPropagation();

    // Lấy trailer trong thẻ cha .movie
    const trailer = this.closest('.js-movie-content').querySelector('.trailer-movie');

    trailer.classList.add("active");
  });
});

closeBtns.forEach(btn => {
  btn.addEventListener('click', function() {
    const trailer = this.closest('.trailer-movie');
    const iframe = trailer.querySelector('.js-iframe');
    const src = iframe.src;

    trailer.classList.remove("active");
    iframe.src = "";          // reset video
    setTimeout(() => iframe.src = src, 100);
  });
});







// next-movie-section

document.querySelectorAll('.movie').forEach(container => {
  const nextBtn = container.querySelector('.js-next');
  const returnBtn = container.querySelector('.js-return');
  const pages = container.querySelectorAll('.js-movie-active');

  let currentIndex = 0; // bắt đầu từ trang đầu tiên

  function updatePage() {
    pages.forEach((page, index) => {
      page.classList.toggle('active', index === currentIndex);
    });

    if (returnBtn) {
      returnBtn.style.display = currentIndex === 0 ? 'none' : 'inline-block';
    }
    if (nextBtn) {
      nextBtn.style.display = currentIndex === pages.length - 1 ? 'none' : 'inline-block';
    }
  }

  
  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      if (currentIndex < pages.length - 1) {
        currentIndex++;
        updatePage();
      }
    });
  }

  
  if (returnBtn) {
    returnBtn.addEventListener('click', () => {
      if (currentIndex > 0) {
        currentIndex--;
        updatePage();
      }
    });
  }

  
  updatePage();
});



// Schedule-loacal

const position = document.querySelector('.js-position');
const ScheduleLocal = document.querySelector('.js-schedule-local');
const localCancel = document.querySelectorAll('.js-schedule-local-cacel')
const locationItems = document.querySelectorAll('.schedule__movie-local-location-item');
const positionText = document.querySelector('.js-position-text')

position.addEventListener('click' , () => {
  ScheduleLocal.classList.add("active");
})

localCancel.forEach(localCancel=>{
  localCancel.addEventListener('click', () => {
    ScheduleLocal.classList.remove ("active");
  });
})

locationItems.forEach(item => {
  item.addEventListener('click', () => {
    // Xóa active ở tất cả item
    locationItems.forEach(i => i.classList.remove('schedule__movie-local-location-item--active'));

    // Thêm active cho item được click
    item.classList.add('schedule__movie-local-location-item--active');

     positionText.innerHTML = `<i class="fa-solid fa-location-dot"></i> ${item.textContent.trim()}`;

     ScheduleLocal.classList.remove ("active");
  });
});




// Reviews-card
const ReviewsBtn = document.querySelector(".js-reviews-btn");
const ReviewsCard = document.querySelectorAll(".js-reviews__list > li");

let current = 0;
const step = 3; 

for (let i = 0; i < step && i < ReviewsCard.length; i++) {
  ReviewsCard[i].style.display = "block";
}
current = step;

ReviewsBtn.addEventListener("click", () => {
  for (let i = current; i < current + step && i <ReviewsCard .length; i++) {
    ReviewsCard[i].style.display = "block";
  }
  current += step;

  if (current >=  ReviewsCard.length) {
    ReviewsBtn.style.display = "none";
  }
});



// BLog Movie && Promotion News

const ContinueBtns = document.querySelectorAll(".js-continue-btn");
const Lists = document.querySelectorAll(".js-list");

const first_show = 8;
const step_continue = 4;

Lists.forEach((list, index) => {
  const items = list.querySelectorAll("li");
  const btn = ContinueBtns[index]; 
  let current_continue = 0;

  items.forEach(item => item.style.display = "none");

  for (let i = 0; i < first_show && i < items.length; i++) {
    items[i].style.display = "grid";
  }
  current_continue = first_show;

  // Nếu tổng số item <= first_show thì ẩn nút ngay từ đầu
  if (items.length <= first_show) {
    btn.style.display = "none";
  }

  btn.addEventListener("click", () => {
    for (let i = current_continue; i < current_continue + step_continue && i < items.length; i++) {
      items[i].style.display = "grid";
    }
    current_continue += step_continue;

    if (current_continue >= items.length) {
      btn.style.display = "none";
    }
  });
});





// Cinema-list
const cinemaList = document.querySelector(".cinema-list");
const items = cinemaList.querySelectorAll(".cinema-item");
const btnBox = cinemaList.querySelector(".movie-theater__btn");
const btn = btnBox.querySelector("button");

const maxShow = 7;

// Nếu số lượng rạp <= 7 thì ẩn nút
if (items.length <= maxShow) {
  btnBox.style.display = "none";
} else {
  // Ẩn các rạp thừa
  items.forEach((item, index) => {
    if (index >= maxShow) item.style.display = "none";
  });

  btn.addEventListener("click", () => {
    // Hiện tất cả
    items.forEach(item => (item.style.display = "flex"));

    // Bật chế độ scroll
    cinemaList.classList.add("list-scrollbar");

    // Ẩn nút
    btnBox.style.display = "none";
  });
}


// Hàm include header/footer
function includeHTML() {
  const elements = document.querySelectorAll("[data-include]");
  elements.forEach(async (el) => {
    const file = el.getAttribute("data-include");
    if (file) {
      try {
        const response = await fetch(file);
        if (response.ok) {
          el.innerHTML = await response.text();

          // ❗ Gắn event sau khi header đã được load
          if (file.includes("header.html")) {
            attachSearchEvents();
          }
        } else {
          el.innerHTML = "Không thể tải " + file;
        }
      } catch (err) {
        console.error("Lỗi include:", err);
      }
    }
  });
}



