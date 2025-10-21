

    /* 입력 -> list에 추가 */
    function addList(){
        //input-bar에서 입력받은 데이터 값 input_list에 대입
        const input_list = document.getElementById("input-bar").value;
        //선택된 옵션의 value값 selected_value에 대입
        const selected_Value = document.getElementById('select-bar').value.trim();
        //선택된 옵션의 text값 selected_text에 대입
        const selected_Text = document.getElementById("select-bar").options[
            document.getElementById("select-bar").selectedIndex
          ].text;

        //ul, li 작성용 변수 작성
        const ul = document.getElementById("todo-list");
        const li = document.createElement("li");
        li.className = "items";

        //공백 입력 후 추가 버튼 클릭시(Error)
        if (input_list === "") {
            alert("할 일을 입력해주세요.");
            return;
        }

        // 왼쪽 span: 체크박스 + 텍스트
        const spanLeft = document.createElement("span");

            // 체크박스
            const checkbox = document.createElement("input");
            checkbox.type = "checkbox";
            checkbox.className = "check-line";
            spanLeft.appendChild(checkbox);
            //input-bar에서 입력한 텍스트값 추가
            spanLeft.appendChild(document.createTextNode(input_list));

        // 오른쪽 span: 중요도 + 삭제 버튼
        const spanRight = document.createElement("span");

            //중요도
            const spanPriority = document.createElement("span");
            if (selected_Value === "low") {
                spanPriority.className="priority-low";
              } else if (selected_Value === "medium") {
                spanPriority.className="priority-medium";
              } else if (selected_Value === "high") {
                spanPriority.className="priority-high";
              }
            spanPriority.textContent = selected_Text;

            //삭제 버튼
            const delBtn = document.createElement("button");
            delBtn.type = "button";
            delBtn.className = "del";
            delBtn.textContent = "삭제";

            spanRight.appendChild(spanPriority);
            spanRight.appendChild(delBtn);

        // 왼쪽, 오른쪽 span들 li에 추가
        li.appendChild(spanLeft);
        li.appendChild(spanRight);


        // ul에 li 추가
        ul.appendChild(li);

        //input값 초기화, select값은 초기값(low)
        document.getElementById("input-bar").value ='';
        document.getElementById("select-bar").value = 'low';
    }

    // 체크박스 체크 토글(밑줄)
    document.getElementById('todo-container').addEventListener('click', function(e) {
          if (e.target.classList.contains('check-line')) {
            const li = e.target.closest('li');
            if (e.target.checked) {
              li.classList.add('completed');
            } else {
              li.classList.remove('completed');
            }
          }
    });

    // 삭제 버튼 클릭 시 삭제
    document.getElementById('todo-list').addEventListener('click', function (e) {
      if (e.target.classList.contains('del')) {
        const item = e.target.closest('.items');
        if (item) {
          item.remove();
        }
      }
    });

    //필터링에 따른 체크박스 표시 변경
    function filterList(type) {
      const items = document.querySelectorAll("#todo-list .items");

      items.forEach(item => {
        const checkbox = item.querySelector(".check-line");

        if (type === "all") {
          item.style.display = "flex"; // 모두 표시
        } else if (type === "checked") {
          item.style.display = checkbox.checked ? "flex" : "none";
        } else if (type === "unchecked") {
          item.style.display = !checkbox.checked ? "flex" : "none";
        }
      });
    }

    // 현재 필터 상태 저장
    let currentFilter = 'all';

    // 필터 버튼 클릭 시 필터 상태 업데이트
    function applyFilter(type) {
      currentFilter = type;
      filterList(type);
    // 필터 버튼 스타일 업데이트
      const buttons = document.querySelectorAll("#filter-box button");
      buttons.forEach(btn => btn.classList.remove("active"));

      const activeButton = document.querySelector(`#filter-box button[onclick="applyFilter('${type}')"]`);
      if (activeButton) {
        activeButton.classList.add("active");
      }
    }


    // 체크박스 상태 변경 시 필터 재적용
    document.addEventListener("DOMContentLoaded", () => {
      const checkboxes = document.querySelectorAll(".check-line");
      checkboxes.forEach(checkbox => {
        checkbox.addEventListener("change", () => {
          filterList(currentFilter);
        });
      });
    });