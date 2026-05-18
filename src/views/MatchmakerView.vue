<template>
  <div class="app-shell" :data-mode="match.mode">
    <AppTopbar
      :user="auth.currentUser"
      route="matchmaker"
      @go="(r) => router.push('/' + r)"
      @logout="logout"
    />

    <div class="page">
      <div v-if="auth.currentUser?.suspended" class="blocked-banner">
        <div class="blocked-banner-icon">⚠️</div>
        <div class="blocked-banner-text">
          <strong>Ваш акаунт відсторонено.</strong><br />
          Причина: {{ auth.currentUser.suspendReason }}. Зверніться до
          адміністратора.
        </div>
      </div>

      <div
        class="hero"
        style="
          --hero-g: linear-gradient(
            145deg,
            #e8edf8 0%,
            #c8d2f0 60%,
            #f7f5f0 100%
          );
          --ac3: #aab8e8;
        "
      >
        <div class="hero-em">💫</div>
        <h1>Панель керування метчмейкера</h1>
        <p>Переглядайте профілі студентів та створюйте пари вручну.</p>
      </div>

      <div class="stats-row" style="grid-template-columns: repeat(3, 1fr)">
        <div class="stat-card">
          <div class="stat-num" style="color: #3a4f8c">
            {{ availableStudents.length }}
          </div>
          <div class="stat-lbl">Студенти без пари</div>
        </div>
        <div class="stat-card">
          <div class="stat-num" style="color: #2a7a4b">
            {{ matchLog.length }}
          </div>
          <div class="stat-lbl">Створено пар сьогодні</div>
        </div>
        <div class="stat-card">
          <div class="stat-num" style="color: #b07000">
            {{ rejectionLog.length }}
          </div>
          <div class="stat-lbl">Зафіксовано відмов</div>
        </div>
      </div>

      <div class="card">
        <h2>👥 Пул студентів</h2>
        <p style="font-size: 13px; color: var(--text2); margin-bottom: 16px">
          Усі зареєстровані студенти. Студенти з парою мають відповідну
          позначку.
        </p>

        <div
          style="
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(155px, 1fr));
            gap: 10px;
          "
        >
          <div
            v-for="student in studentProfiles"
            :key="'pool' + student.id"
            style="
              background: var(--surface);
              border-radius: 12px;
              padding: 14px 12px;
              border: 2px solid var(--border2);
              position: relative;
              transition: all 0.2s;
            "
            :style="
              isMatched(student.id) ? 'opacity:0.5;border-style:dashed;' : ''
            "
          >
            <div
              v-if="isMatched(student.id)"
              style="
                position: absolute;
                top: 7px;
                right: 7px;
                background: #2a7a4b;
                color: #fff;
                font-size: 9px;
                font-weight: 700;
                padding: 1px 6px;
                border-radius: 8px;
              "
            >
              У ПАРІ
            </div>
            <div style="font-size: 26px; margin-bottom: 6px">
              {{ student.avatar }}
            </div>
            <div style="font-weight: 700; font-size: 13px; margin-bottom: 2px">
              {{ student.name }}
            </div>
            <div
              style="font-size: 10px; color: var(--text2); margin-bottom: 4px"
            >
              {{ student.faculty }} · {{ student.year }}
            </div>
            <div
              style="font-size: 10px; color: var(--text3); margin-bottom: 5px"
            >
              {{ student.mode === "romance" ? "💕" : "🤝" }}
              {{
                student.interests?.slice(0, 2).join(", ") ||
                "Інтереси не вказані"
              }}
            </div>
            <div
              v-if="student.mbti"
              style="
                display: inline-block;
                font-size: 10px;
                background: var(--ac2);
                color: var(--ac);
                padding: 1px 7px;
                border-radius: 8px;
                border: 1px solid var(--ac3);
                font-weight: 700;
              "
            >
              {{ student.mbti }}
            </div>
          </div>
        </div>
      </div>

      <div class="card">
        <h2>💞 Створити пару</h2>
        <p style="font-size: 13px; color: var(--text2); margin-bottom: 20px">
          Оберіть Студента А, оберіть Студента Б, а потім об'єднайте їх!
        </p>

        <div
          style="
            display: flex;
            gap: 0;
            margin-bottom: 24px;
            border-radius: 14px;
            overflow: hidden;
            border: 2px solid var(--border2);
            width: fit-content;
          "
        >
          <button
            @click="setMatchMode('romance')"
            style="
              display: flex;
              align-items: center;
              gap: 10px;
              padding: 14px 28px;
              border: none;
              cursor: pointer;
              transition: all 0.2s;
              font-family: inherit;
              font-size: 14px;
              font-weight: 700;
            "
            :style="
              matchMode === 'romance'
                ? 'background:linear-gradient(135deg,#fce8ef,#f8d0df);color:#c03060;box-shadow:inset 0 0 0 2px #d96a8a;'
                : 'background:var(--surface2);color:var(--text2);'
            "
          >
            <span style="font-size: 22px">💕</span>
            <div style="text-align: left">
              <div>Романтика</div>
              <div style="font-size: 10px; font-weight: 400; opacity: 0.7">
                Знайти партнера
              </div>
            </div>
            <div
              v-if="matchMode === 'romance'"
              style="
                width: 8px;
                height: 8px;
                border-radius: 50%;
                background: #d96a8a;
                margin-left: 4px;
              "
            ></div>
          </button>
          <div style="width: 2px; background: var(--border2)"></div>
          <button
            @click="setMatchMode('friends')"
            style="
              display: flex;
              align-items: center;
              gap: 10px;
              padding: 14px 28px;
              border: none;
              cursor: pointer;
              transition: all 0.2s;
              font-family: inherit;
              font-size: 14px;
              font-weight: 700;
            "
            :style="
              matchMode === 'friends'
                ? 'background:linear-gradient(135deg,#e8f4ec,#d0ecda);color:#1a6b3a;box-shadow:inset 0 0 0 2px #4a9a6a;'
                : 'background:var(--surface2);color:var(--text2);'
            "
          >
            <span style="font-size: 22px">🤝</span>
            <div style="text-align: left">
              <div>Дружба</div>
              <div style="font-size: 10px; font-weight: 400; opacity: 0.7">
                Знайти друга
              </div>
            </div>
            <div
              v-if="matchMode === 'friends'"
              style="
                width: 8px;
                height: 8px;
                border-radius: 50%;
                background: #4a9a6a;
                margin-left: 4px;
              "
            ></div>
          </button>
        </div>

        <div
          style="
            display: inline-flex;
            align-items: center;
            gap: 6px;
            padding: 5px 12px;
            border-radius: 20px;
            font-size: 12px;
            font-weight: 700;
            margin-bottom: 20px;
          "
          :style="
            matchMode === 'romance'
              ? 'background:#fce8ef;color:#d96a8a;border:1px solid #f0b0c0;'
              : 'background:#e8f4ec;color:#2a7a4b;border:1px solid #a0d8b0;'
          "
        >
          {{
            matchMode === "romance"
              ? "💕 Режим 'Романтика' — підбір студентів, які шукають партнерів"
              : "🤝 Режим 'Дружба' — підбір студентів, які шукають друзів"
          }}
        </div>

        <div
          v-if="eligibleStudents.length < 2"
          style="
            padding: 24px;
            text-align: center;
            background: var(--surface2);
            border-radius: 10px;
            color: var(--text3);
            font-size: 13px;
          "
        >
          {{
            eligibleStudents.length === 0
              ? "😔 Немає студентів без пари у цьому режимі."
              : "😔 Для створення пари потрібно щонайменше 2 студенти без пари у цьому режимі."
          }}
        </div>

        <div
          v-else
          style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 14px"
        >
          <div style="display: flex; flex-direction: column">
            <div
              style="
                font-size: 11px;
                font-weight: 700;
                text-transform: uppercase;
                letter-spacing: 0.5px;
                color: #4a90d9;
                margin-bottom: 8px;
                padding-bottom: 6px;
                border-bottom: 2px solid #4a90d9;
              "
            >
              👤 Студент А
            </div>
            <input
              type="text"
              v-model="searchA"
              placeholder="🔍 Пошук..."
              style="
                margin-bottom: 8px;
                padding: 7px 10px;
                border: 2px solid var(--border2);
                border-radius: 8px;
                background: var(--surface2);
                color: var(--text);
                font-family: inherit;
                font-size: 12px;
                outline: none;
              "
            />
            <div
              v-if="filteredEligibleA.length === 0"
              style="
                padding: 12px;
                text-align: center;
                background: var(--surface2);
                border-radius: 8px;
                color: var(--text3);
                font-size: 12px;
              "
            >
              Студентів не знайдено
            </div>
            <div v-else style="display: flex; flex-direction: column; gap: 5px">
              <div
                v-for="student in filteredEligibleA"
                :key="'a' + student.id"
                @click="selectStudentA(student)"
                style="
                  border-radius: 8px;
                  padding: 9px 10px;
                  transition: all 0.15s;
                  background: var(--surface);
                  display: flex;
                  align-items: center;
                  gap: 8px;
                "
                :style="
                  manualA?.id === student.id
                    ? 'border:2px solid #4a90d9;background:#e8f2fc;cursor:pointer;'
                    : manualB?.id === student.id
                      ? 'border:2px solid var(--border2);opacity:0.35;cursor:not-allowed;'
                      : 'border:2px solid var(--border2);cursor:pointer;'
                "
              >
                <div style="font-size: 18px; flex-shrink: 0">
                  {{ student.avatar }}
                </div>
                <div style="flex: 1; min-width: 0">
                  <div
                    style="
                      font-weight: 700;
                      font-size: 12px;
                      white-space: nowrap;
                      overflow: hidden;
                      text-overflow: ellipsis;
                    "
                  >
                    {{ student.name }}
                  </div>
                  <div style="font-size: 10px; color: var(--text2)">
                    {{ student.faculty }}
                  </div>
                </div>
                <div
                  v-if="manualA?.id === student.id"
                  style="
                    color: #4a90d9;
                    font-size: 13px;
                    font-weight: 700;
                    flex-shrink: 0;
                  "
                >
                  ✓
                </div>
              </div>
            </div>
          </div>

          <div style="display: flex; flex-direction: column">
            <div
              style="
                font-size: 11px;
                font-weight: 700;
                text-transform: uppercase;
                letter-spacing: 0.5px;
                color: #d96a8a;
                margin-bottom: 8px;
                padding-bottom: 6px;
                border-bottom: 2px solid #d96a8a;
              "
            >
              👤 Студент Б
            </div>
            <input
              type="text"
              v-model="searchB"
              placeholder="🔍 Пошук..."
              style="
                margin-bottom: 8px;
                padding: 7px 10px;
                border: 2px solid var(--border2);
                border-radius: 8px;
                background: var(--surface2);
                color: var(--text);
                font-family: inherit;
                font-size: 12px;
                outline: none;
              "
            />

            <div
              v-if="!manualA"
              style="
                display: flex;
                align-items: center;
                justify-content: center;
                padding: 30px 10px;
                background: var(--surface2);
                border-radius: 8px;
                text-align: center;
                color: var(--text3);
                font-size: 12px;
              "
            >
              👈 Спочатку оберіть Студента А
            </div>

            <div
              v-else-if="filteredEligibleB.length === 0"
              style="
                padding: 12px;
                text-align: center;
                background: var(--surface2);
                border-radius: 8px;
                color: var(--text3);
                font-size: 12px;
              "
            >
              Студентів не знайдено
            </div>

            <div v-else style="display: flex; flex-direction: column; gap: 5px">
              <div
                v-for="student in filteredEligibleB"
                :key="'b' + student.id"
                @click="selectStudentB(student)"
                style="
                  border-radius: 8px;
                  padding: 9px 10px;
                  transition: all 0.15s;
                  background: var(--surface);
                  display: flex;
                  align-items: center;
                  gap: 8px;
                "
                :style="
                  manualB?.id === student.id
                    ? 'border:2px solid #d96a8a;background:#fce8ef;cursor:pointer;'
                    : manualA?.id === student.id
                      ? 'border:2px solid var(--border2);opacity:0.35;cursor:not-allowed;'
                      : 'border:2px solid var(--border2);cursor:pointer;'
                "
              >
                <div style="font-size: 18px; flex-shrink: 0">
                  {{ student.avatar }}
                </div>
                <div style="flex: 1; min-width: 0">
                  <div
                    style="
                      font-weight: 700;
                      font-size: 12px;
                      white-space: nowrap;
                      overflow: hidden;
                      text-overflow: ellipsis;
                    "
                  >
                    {{ student.name }}
                  </div>
                  <div style="font-size: 10px; color: var(--text2)">
                    {{ student.faculty }}
                  </div>
                </div>
                <div
                  v-if="manualB?.id === student.id"
                  style="
                    color: #d96a8a;
                    font-size: 13px;
                    font-weight: 700;
                    flex-shrink: 0;
                  "
                >
                  ✓
                </div>
              </div>
            </div>
          </div>

          <div style="display: flex; flex-direction: column">
            <div
              style="
                font-size: 11px;
                font-weight: 700;
                text-transform: uppercase;
                letter-spacing: 0.5px;
                color: var(--ac);
                margin-bottom: 8px;
                padding-bottom: 6px;
                border-bottom: 2px solid var(--ac);
              "
            >
              ✨ Попередній перегляд
            </div>

            <div
              v-if="!manualA && !manualB"
              style="
                display: flex;
                flex-direction: column;
                align-items: center;
                justify-content: center;
                gap: 8px;
                padding: 30px 10px;
                background: var(--surface2);
                border-radius: 10px;
                text-align: center;
                color: var(--text3);
                font-size: 12px;
              "
            >
              <div style="font-size: 26px">
                {{ matchMode === "romance" ? "💕" : "🤝" }}
              </div>
              Оберіть двох студентів
            </div>

            <div
              v-else-if="manualA && !manualB"
              style="
                padding: 14px;
                background: #e8f2fc;
                border: 2px solid #4a90d9;
                border-radius: 10px;
              "
            >
              <div style="text-align: center; margin-bottom: 10px">
                <div style="font-size: 34px">{{ manualA.avatar }}</div>
                <div style="font-weight: 700; font-size: 14px; margin-top: 4px">
                  {{ manualA.name }}
                </div>
                <div style="font-size: 10px; color: var(--text2)">
                  {{ manualA.faculty }} · {{ manualA.year }}
                </div>
                <div
                  v-if="manualA.mbti"
                  style="
                    display: inline-block;
                    margin-top: 5px;
                    font-size: 10px;
                    background: #4a90d9;
                    color: #fff;
                    padding: 2px 7px;
                    border-radius: 7px;
                    font-weight: 700;
                  "
                >
                  {{ manualA.mbti }}
                </div>
              </div>
              <div
                style="
                  display: flex;
                  flex-wrap: wrap;
                  gap: 4px;
                  margin-bottom: 8px;
                "
              >
                <span
                  v-for="t in manualA?.interests || []"
                  :key="t"
                  style="
                    font-size: 10px;
                    padding: 2px 7px;
                    background: rgba(74, 144, 217, 0.15);
                    color: #4a90d9;
                    border-radius: 10px;
                    border: 1px solid rgba(74, 144, 217, 0.3);
                  "
                  >{{ t }}</span
                >
              </div>
              <div
                style="
                  font-size: 11px;
                  color: var(--text2);
                  background: rgba(255, 255, 255, 0.6);
                  border-radius: 6px;
                  padding: 7px;
                  margin-bottom: 8px;
                "
              >
                <div>📚 {{ manualA.studyHabit }}</div>
                <div>⏰ {{ manualA.freeTime }}</div>
              </div>
              <p
                style="
                  text-align: center;
                  font-size: 11px;
                  color: #4a90d9;
                  font-weight: 600;
                  margin-bottom: 6px;
                "
              >
                → Тепер оберіть Студента Б
              </p>
              <button
                class="btn btn-ghost btn-full"
                style="font-size: 11px"
                @click="manualA = null"
              >
                ✕ Очистити
              </button>
            </div>

            <div
              v-else-if="manualA && manualB"
              style="
                padding: 14px;
                background: var(--ac2);
                border: 2px solid var(--ac3);
                border-radius: 10px;
                display: flex;
                flex-direction: column;
                gap: 10px;
              "
            >
              <div style="display: flex; align-items: center; gap: 8px">
                <div
                  style="
                    flex: 1;
                    background: rgba(255, 255, 255, 0.65);
                    border-radius: 8px;
                    padding: 10px 8px;
                    text-align: center;
                  "
                >
                  <div style="font-size: 26px">{{ manualA.avatar }}</div>
                  <div
                    style="font-weight: 700; font-size: 12px; margin-top: 3px"
                  >
                    {{ manualA.name.split(" ")[0] }}
                  </div>
                  <div style="font-size: 9px; color: var(--text2)">
                    {{ manualA.faculty }}
                  </div>
                  <div
                    v-if="manualA.mbti"
                    style="
                      margin-top: 3px;
                      display: inline-block;
                      font-size: 9px;
                      background: #4a90d9;
                      color: #fff;
                      padding: 1px 5px;
                      border-radius: 5px;
                    "
                  >
                    {{ manualA.mbti }}
                  </div>
                </div>
                <div style="text-align: center; flex-shrink: 0">
                  <div style="font-size: 20px">
                    {{ matchMode === "romance" ? "💞" : "🤝" }}
                  </div>
                  <div
                    style="
                      font-size: 9px;
                      font-weight: 700;
                      margin-top: 2px;
                      padding: 2px 6px;
                      border-radius: 8px;
                    "
                    :style="
                      matchMode === 'romance'
                        ? 'background:#fce8ef;color:#d96a8a;'
                        : 'background:#e8f4ec;color:#2a7a4b;'
                    "
                  >
                    {{ matchMode === "romance" ? "Романтика" : "Друзі" }}
                  </div>
                </div>
                <div
                  style="
                    flex: 1;
                    background: rgba(255, 255, 255, 0.65);
                    border-radius: 8px;
                    padding: 10px 8px;
                    text-align: center;
                  "
                >
                  <div style="font-size: 26px">{{ manualB.avatar }}</div>
                  <div
                    style="font-weight: 700; font-size: 12px; margin-top: 3px"
                  >
                    {{ manualB.name.split(" ")[0] }}
                  </div>
                  <div style="font-size: 9px; color: var(--text2)">
                    {{ manualB.faculty }}
                  </div>
                  <div
                    v-if="manualB.mbti"
                    style="
                      margin-top: 3px;
                      display: inline-block;
                      font-size: 9px;
                      background: #d96a8a;
                      color: #fff;
                      padding: 1px 5px;
                      border-radius: 5px;
                    "
                  >
                    {{ manualB.mbti }}
                  </div>
                </div>
              </div>

              <div
                style="
                  background: rgba(255, 255, 255, 0.65);
                  border-radius: 8px;
                  padding: 10px;
                "
              >
                <div
                  style="
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-bottom: 5px;
                  "
                >
                  <span style="font-size: 11px; color: var(--text2)"
                    >Сумісність</span
                  >
                  <strong style="color: var(--ac); font-size: 15px"
                    >{{ calcCompat(manualA, manualB) }}%</strong
                  >
                </div>
                <div
                  style="
                    background: rgba(0, 0, 0, 0.08);
                    height: 6px;
                    border-radius: 3px;
                    overflow: hidden;
                  "
                >
                  <div
                    :style="{
                      width: calcCompat(manualA, manualB) + '%',
                      height: '100%',
                      background: 'var(--ac)',
                      borderRadius: '3px',
                      transition: 'width 0.4s ease',
                    }"
                  ></div>
                </div>
                <div
                  v-if="sharedInterests.length"
                  style="
                    margin-top: 6px;
                    font-size: 11px;
                    color: var(--ac);
                    font-weight: 600;
                  "
                >
                  ✨ Спільне: {{ sharedInterests.join(", ") }}
                </div>
              </div>

              <div
                v-if="hasRejectionHistory"
                style="
                  padding: 7px 9px;
                  background: #fff0ee;
                  border-radius: 7px;
                  border: 1px solid #fcc;
                  font-size: 11px;
                  color: #c0392b;
                  font-weight: 600;
                "
              >
                🚫 Хтось із них уже відхиляв іншого раніше
              </div>

              <button
                class="btn btn-primary btn-full"
                style="font-size: 13px; padding: 10px"
                :disabled="auth.currentUser?.suspended || hasRejectionHistory"
                @click="confirmManualMatch"
              >
                {{
                  matchMode === "romance"
                    ? "💞 Підібрати як пару"
                    : "🤝 Підібрати як друзів"
                }}
              </button>
              <div style="display: flex; gap: 6px">
                <button
                  class="btn btn-ghost"
                  style="flex: 1; font-size: 11px; padding: 6px"
                  @click="manualA = null"
                >
                  ✕ Очистити А
                </button>
                <button
                  class="btn btn-ghost"
                  style="flex: 1; font-size: 11px; padding: 6px"
                  @click="manualB = null"
                >
                  ✕ Очистити Б
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="card">
        <h2>📋 Історія пар та відмов</h2>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px">
          <div>
            <div
              style="
                font-size: 11px;
                font-weight: 700;
                text-transform: uppercase;
                letter-spacing: 0.5px;
                color: #2a7a4b;
                margin-bottom: 10px;
                padding-bottom: 6px;
                border-bottom: 2px solid #2a7a4b;
              "
            >
              💞 Створені пари
            </div>
            <div
              v-if="matchLog.length === 0"
              style="
                padding: 24px;
                text-align: center;
                background: var(--surface2);
                border-radius: 10px;
                color: var(--text3);
                font-size: 13px;
              "
            >
              Ще немає створених пар
            </div>
            <div v-else style="display: flex; flex-direction: column; gap: 8px">
              <div
                v-for="(m, i) in matchLog"
                :key="'m' + i"
                style="
                  background: #f0faf4;
                  border: 1px solid #b8e6c8;
                  border-radius: 10px;
                  padding: 12px 14px;
                "
              >
                <div
                  style="
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    margin-bottom: 8px;
                  "
                >
                  <span
                    style="
                      font-size: 10px;
                      font-weight: 700;
                      padding: 2px 8px;
                      border-radius: 10px;
                    "
                    :style="
                      m.mode === 'romance'
                        ? 'background:#fce8ef;color:#d96a8a;border:1px solid #f0b0c0;'
                        : 'background:#e8f4ec;color:#2a7a4b;border:1px solid #a0d8b0;'
                    "
                  >
                    {{ m.mode === "romance" ? "💕 Романтика" : "🤝 Дружба" }}
                  </span>
                  <span style="font-size: 10px; color: var(--text3)"
                    >{{ 100 }}% сумісність</span
                  >
                </div>

                <div style="display: flex; align-items: center; gap: 10px">
                  <div
                    style="
                      display: flex;
                      align-items: center;
                      gap: 6px;
                      flex: 1;
                    "
                  >
                    <div style="font-size: 22px">{{ m.avatarA }}</div>
                    <div style="min-width: 0">
                      <div style="font-weight: 700; font-size: 12px">
                        {{ m.nameA }}
                      </div>
                      <div style="font-size: 10px; color: var(--text2)">
                        {{ m.facultyA }}
                      </div>
                    </div>
                  </div>
                  <div style="font-size: 15px; flex-shrink: 0">
                    {{ m.mode === "romance" ? "💞" : "🤝" }}
                  </div>
                  <div
                    style="
                      display: flex;
                      align-items: center;
                      gap: 6px;
                      flex: 1;
                      justify-content: flex-end;
                      text-align: right;
                    "
                  >
                    <div style="min-width: 0">
                      <div style="font-weight: 700; font-size: 12px">
                        {{ m.nameB }}
                      </div>
                      <div style="font-size: 10px; color: var(--text2)">
                        {{ m.facultyB }}
                      </div>
                    </div>
                    <div style="font-size: 22px">{{ m.avatarB }}</div>
                  </div>
                </div>

                <div
                  style="
                    margin-top: 10px;
                    padding-top: 8px;
                    border-top: 1px solid #b8e6c8;
                  "
                >
                  <div
                    style="
                      font-size: 10px;
                      color: var(--text2);
                      margin-bottom: 6px;
                      font-weight: 600;
                    "
                  >
                    🙋 Хтось захотів відмовитися?
                  </div>
                  <div style="display: flex; gap: 6px">
                    <button
                      class="btn btn-sm"
                      style="
                        flex: 1;
                        font-size: 10px;
                        padding: 5px 8px;
                        background: #fff0ee;
                        color: #c0392b;
                        border: 1px solid #fcc;
                        border-radius: 7px;
                        cursor: pointer;
                        transition: all 0.15s;
                      "
                      @click="selfReject(m, 'A')"
                    >
                      {{ m.nameA.split(" ")[0] }} відмовляється ❌
                    </button>
                    <button
                      class="btn btn-sm"
                      style="
                        flex: 1;
                        font-size: 10px;
                        padding: 5px 8px;
                        background: #fff0ee;
                        color: #c0392b;
                        border: 1px solid #fcc;
                        border-radius: 7px;
                        cursor: pointer;
                        transition: all 0.15s;
                      "
                      @click="selfReject(m, 'B')"
                    >
                      {{ m.nameB.split(" ")[0] }} відмовляється ❌
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div>
            <div
              style="
                font-size: 11px;
                font-weight: 700;
                text-transform: uppercase;
                letter-spacing: 0.5px;
                color: #c0392b;
                margin-bottom: 10px;
                padding-bottom: 6px;
                border-bottom: 2px solid #c0392b;
              "
            >
              🚫 Журнал відмов
            </div>
            <div
              v-if="rejectionLog.length === 0"
              style="
                padding: 24px;
                text-align: center;
                background: var(--surface2);
                border-radius: 10px;
                color: var(--text3);
                font-size: 13px;
              "
            >
              Відмов не зафіксовано
            </div>
            <div v-else style="display: flex; flex-direction: column; gap: 7px">
              <div
                v-for="(r, i) in rejectionLog"
                :key="'r' + i"
                style="
                  background: #fff8f0;
                  border: 1px solid #fde8a0;
                  border-radius: 10px;
                  padding: 10px 13px;
                  display: flex;
                  align-items: center;
                  gap: 10px;
                "
              >
                <div style="font-size: 20px">{{ r.avatarRejecter }}</div>
                <div style="flex: 1; min-width: 0">
                  <div style="font-weight: 700; font-size: 12px">
                    {{ r.rejecter }}
                  </div>
                  <div style="font-size: 10px; color: var(--text2)">
                    відмовився(-лась) від <strong>{{ r.rejected }}</strong>
                  </div>
                  <div
                    style="
                      font-size: 9px;
                      margin-top: 2px;
                      padding: 1px 6px;
                      border-radius: 6px;
                      display: inline-block;
                    "
                    :style="
                      r.mode === 'romance'
                        ? 'background:#fce8ef;color:#d96a8a;'
                        : 'background:#e8f4ec;color:#2a7a4b;'
                    "
                  >
                    {{ r.mode === "romance" ? "💕 Романтика" : "🤝 Дружба" }}
                  </div>
                </div>
                <div style="font-size: 18px">{{ r.avatarRejected }}</div>
                <div style="font-size: 13px">❌</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="card">
        <h2>💬 Чат метчмейкерів</h2>
        <p style="font-size: 13px; color: var(--text2); margin-bottom: 16px">
          Спілкуйтеся з іншими метчмейкерами в реальному часі.
        </p>

        <div
          ref="chatBox"
          style="
            height: 260px;
            overflow-y: auto;
            display: flex;
            flex-direction: column;
            gap: 8px;
            padding: 12px;
            background: var(--surface2);
            border-radius: 10px;
            border: 1px solid var(--border2);
            margin-bottom: 12px;
          "
        >
          <div
            v-if="chatMessages.length === 0"
            style="
              display: flex;
              align-items: center;
              justify-content: center;
              height: 100%;
              color: var(--text3);
              font-size: 13px;
            "
          >
            Ще немає повідомлень. Привітайтеся! 👋
          </div>
          <div
            v-for="(msg, i) in chatMessages"
            :key="'chat' + i"
            style="display: flex; gap: 8px; align-items: flex-start"
            :style="msg.self ? 'flex-direction:row-reverse;' : ''"
          >
            <div style="font-size: 22px; flex-shrink: 0; line-height: 1">
              {{ msg.avatar }}
            </div>
            <div
              :style="
                msg.self
                  ? 'background:linear-gradient(135deg,#e8f2fc,#d0e8f8);border:1px solid #b0d0f0;border-radius:12px 4px 12px 12px;'
                  : 'background:var(--surface);border:1px solid var(--border2);border-radius:4px 12px 12px 12px;'
              "
              style="padding: 8px 12px; max-width: 70%"
            >
              <div
                style="font-size: 10px; font-weight: 700; margin-bottom: 3px"
                :style="
                  msg.self
                    ? 'color:#4a90d9;text-align:right;'
                    : 'color:var(--text2);'
                "
              >
                {{ msg.sender }}
              </div>
              <div style="font-size: 13px; line-height: 1.4">
                {{ msg.text }}
              </div>
              <div
                style="font-size: 10px; color: var(--text3); margin-top: 3px"
                :style="msg.self ? 'text-align:right;' : ''"
              >
                {{ msg.time }}
              </div>
            </div>
          </div>
        </div>

        <div style="display: flex; gap: 8px">
          <input
            v-model="chatInput"
            @keydown.enter="sendChat"
            type="text"
            placeholder="Напишіть повідомлення…"
            style="
              flex: 1;
              padding: 9px 12px;
              border: 2px solid var(--border2);
              border-radius: 10px;
              background: var(--surface2);
              color: var(--text);
              font-family: inherit;
              font-size: 13px;
              outline: none;
            "
          />
          <button
            class="btn btn-primary"
            style="padding: 9px 18px; font-size: 13px"
            :disabled="!chatInput.trim()"
            @click="sendChat"
          >
            Надіслати ➤
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
  import { ref, computed, reactive, nextTick } from "vue";
  import { useRouter } from "vue-router";
  import { useAuthStore } from "../stores/auth";
  import { useMatchStore } from "../stores/match";
  import { useToast } from "../composables/useToast";
  import AppTopbar from "../components/AppTopbar.vue";

  const router = useRouter();
  const auth = useAuthStore();
  const match = useMatchStore();
  const { showToast } = useToast();

  function logout() {
    auth.logout();
    router.push("/");
  }

  // ── Профілі студентів ──────────────────────────────────────────────────────────
  const studentProfiles = reactive([
    {
      id: 5,
      name: "Катя Бріла",
      faculty: "Математики та цифрових технології",
      year: "4-ий курс",
      mode: "friends",
      avatar: "🥟",
      bio: "Я люблю розумних людей!",
      interests: ["Аніме", "Скелелазіння", "Шахи"],
      studyHabit: "Сова",
      freeTime: "Дослідження міста",
      rejections: [],
      mbti: "INTJ",
    },
    {
      id: 6,
      name: "Каміла Жмака",
      faculty: "Математики та цифрових технології",
      year: "4-ий курс",
      mode: "friends",
      avatar: "🌿",
      bio: "Я люблю розумних людей!",
      interests: ["Аніме", "Скелелазіння", "Шахи"],
      studyHabit: "Сова",
      freeTime: "Дослідження міста",
      rejections: [],
      mbti: "INTJ",
    },
    {
      id: 7,
      name: "Ніна Камікадзе",
      faculty: "Право",
      year: "1-й курс",
      mode: "romance",
      avatar: "⚖️",
      bio: "Президент дебатного клубу, кавоман.",
      interests: ["Музика", "Подорожі", "Мистецтво"],
      studyHabit: "Сова",
      freeTime: "Соціальні заходи",
      rejections: [],
      mbti: "ENTJ",
    },
    {
      id: 8,
      name: "Омар Ель-Факіф",
      faculty: "Економічний ",
      year: "4-й курс",
      mode: "friends",
      avatar: "📊",
      bio: "Засновник стартапу, шукаю співзасновників.",
      interests: ["Програмування", "Ігри", "Музика"],
      studyHabit: "Гнучкий графік",
      freeTime: "Вдома/у приміщенні",
      rejections: [],
      mbti: "INTJ",
    },
    {
      id: 9,
      name: "Галя Вареник",
      faculty: "Хімічний",
      year: "2-й курс",
      mode: "romance",
      avatar: "🎨",
      bio: "Художниця, поетеса, вічна мрійниця.",
      interests: ["Мистецтво", "Музика", "Читання"],
      studyHabit: "Рання пташка",
      freeTime: "Вдома/у приміщенні",
      rejections: [],
      mbti: "INFP",
    },
  ]);

  // ── Збереження пар ───────────────────────────────────────────────────────────
  const matchedIds = ref(new Set());
  function isMatched(id) {
    return matchedIds.value.has(id);
  }

  // Студенти без пари
  const availableStudents = computed(() =>
    studentProfiles.filter((s) => !isMatched(s.id)),
  );

  // ── Створення пари ────────────────────────────────────────────────────────────
  const matchMode = ref("romance");
  const manualA = ref(null);
  const manualB = ref(null);
  const searchA = ref("");
  const searchB = ref("");

  // Лише студенти без пари обраного режиму
  const eligibleStudents = computed(() =>
    studentProfiles.filter(
      (s) => s.mode === matchMode.value && !isMatched(s.id),
    ),
  );

  // Фільтрація пошуку для колонок
  const filteredEligibleA = computed(() => {
    const q = searchA.value.trim().toLowerCase();
    if (!q) return eligibleStudents.value;
    return eligibleStudents.value.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.faculty.toLowerCase().includes(q) ||
        s.interests.some((i) => i.toLowerCase().includes(q)),
    );
  });

  const filteredEligibleB = computed(() => {
    const q = searchB.value.trim().toLowerCase();
    if (!q) return eligibleStudents.value;
    return eligibleStudents.value.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.faculty.toLowerCase().includes(q) ||
        s.interests.some((i) => i.toLowerCase().includes(q)),
    );
  });

  function setMatchMode(mode) {
    matchMode.value = mode;
    manualA.value = null;
    manualB.value = null;
    searchA.value = "";
    searchB.value = "";
  }

  function selectStudentA(p) {
    if (manualB.value?.id === p.id) return;
    manualA.value = manualA.value?.id === p.id ? null : p;
  }
  function selectStudentB(p) {
    if (manualA.value?.id === p.id) return;
    manualB.value = manualB.value?.id === p.id ? null : p;
  }

  function calcCompat(a, b) {
    if (!a || !b) return 0;
    let score = 40;
    score += a.interests.filter((i) => b.interests.includes(i)).length * 12;
    if (a.studyHabit === b.studyHabit) score += 10;
    if (a.freeTime === b.freeTime) score += 10;
    return Math.min(score, 99);
  }

  const sharedInterests = computed(() =>
    manualA.value && manualB.value
      ? manualA.value.interests.filter((i) =>
          manualB.value.interests.includes(i),
        )
      : [],
  );

  const hasRejectionHistory = computed(
    () =>
      manualA.value &&
      manualB.value &&
      (manualA.value.rejections.includes(manualB.value.name) ||
        manualB.value.rejections.includes(manualA.value.name)),
  );

  // ── Журнали ───────────────────────────────────────────────────────────────────
  const matchLog = ref([]);
  const rejectionLog = ref([]);

  function confirmManualMatch() {
    if (!manualA.value || !manualB.value) return;
    const compat = calcCompat(manualA.value, manualB.value);

    const entry = {
      id: Date.now(),
      nameA: manualA.value.name,
      avatarA: manualA.value.avatar,
      facultyA: manualA.value.faculty,
      idA: manualA.value.id,
      nameB: manualB.value.name,
      avatarB: manualB.value.avatar,
      facultyB: manualB.value.faculty,
      idB: manualB.value.id,
      compat,
      mode: matchMode.value,
    };

    matchLog.value.unshift(entry);

    const newSet = new Set(matchedIds.value);
    newSet.add(manualA.value.id);
    newSet.add(manualB.value.id);
    matchedIds.value = newSet;

    match.addLog(
      "match",
      `Створено пару ${manualA.value.name} та ${manualB.value.name} (${compat}% сумісності, ${matchMode.value})`,
    );
    showToast(
      `${matchMode.value === "romance" ? "💞" : "🤝"} Пару ${manualA.value.name} та ${manualB.value.name} створено!`,
    );
    manualA.value = null;
    manualB.value = null;
  }

  function selfReject(matchEntry, who) {
    const rejecter =
      who === "A"
        ? {
            name: matchEntry.nameA,
            avatar: matchEntry.avatarA,
            id: matchEntry.idA,
          }
        : {
            name: matchEntry.nameB,
            avatar: matchEntry.avatarB,
            id: matchEntry.idB,
          };
    const rejected =
      who === "A"
        ? {
            name: matchEntry.nameB,
            avatar: matchEntry.avatarB,
            id: matchEntry.idB,
          }
        : {
            name: matchEntry.nameA,
            avatar: matchEntry.avatarA,
            id: matchEntry.idA,
          };

    rejectionLog.value.unshift({
      rejecter: rejecter.name,
      avatarRejecter: rejecter.avatar,
      rejected: rejected.name,
      avatarRejected: rejected.avatar,
      mode: matchEntry.mode,
    });

    const student = studentProfiles.find((s) => s.id === rejecter.id);
    if (student && !student.rejections.includes(rejected.name)) {
      student.rejections.push(rejected.name);
    }

    const newSet = new Set(matchedIds.value);
    newSet.delete(matchEntry.idA);
    newSet.delete(matchEntry.idB);
    matchedIds.value = newSet;

    const idx = matchLog.value.indexOf(matchEntry);
    if (idx > -1) matchLog.value.splice(idx, 1);

    showToast(`🚫 ${rejecter.name} відмовився(-лась) — обох повернуто до пулу`);
  }

  // ── Чат метчмейкерів ───────────────────────────────────────────────────────────
  const chatMessages = ref([]);
  const chatInput = ref("");
  const chatBox = ref(null);

  function sendChat() {
    const text = chatInput.value.trim();
    if (!text) return;

    const user = auth.currentUser;
    chatMessages.value.push({
      sender: user?.name || user?.email || "Ви",
      avatar: user?.avatar || "🧑",
      text,
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
      self: true,
    });

    chatInput.value = "";

    nextTick(() => {
      if (chatBox.value) chatBox.value.scrollTop = chatBox.value.scrollHeight;
    });
  }
</script>
