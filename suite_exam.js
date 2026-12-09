/**
 * 共通テスト実戦演習 ＆ LegoSuite 全マシマシ統合モジュール
 * 対象: （4章_反復処理演習①）エンドレス・スクワット地獄 〜天使猫の無限ループ筋トレ〜
 * ※配列未学習者向け仕様を厳守（配列は一切使用せず純粋な反復処理のみ出題！）
 */
(function initCh4SquatSuite() {
    if (typeof LegoSuite === 'undefined') return;

    const sound = (typeof LegoSoundEngine !== 'undefined') ? new LegoSoundEngine() : null;
    const APP_ID = 'ch4-squat-loop';
    const PASSCODE = '初期化はループの外、更新を忘れると無限スクワット地獄ニャ';

    let suiteScore = 0;
    const syncStampIfReady = () => {
        if (typeof LegoUI !== 'undefined' && LegoUI.recordStamp) {
            LegoUI.recordStamp(APP_ID, {
                title: 'エンドレス・スクワット地獄',
                chapter: 4,
                charName: '美筋天使猫',
                bestScore: Math.max(1800, suiteScore),
                rank: suiteScore >= 2400 ? 'SSS' : 'AAA',
                passcode: PASSCODE
            });
        }
    };

    const suite = LegoSuite.create({
        appId: APP_ID,
        appTitle: 'エンドレス・スクワット地獄',
        chapter: 4,
        unitTitle: '反復処理（カウンタループ・累積和・条件ループ＆無限ループ回避）',
        charName: '天国の門番・美筋天使猫',
        mascotSrc: './squat_title.jpg',
        mascotQuote: '配列なし純粋ループ勝負ニャ！初期化位置と終了時のカウンタ値に注意するニャ！',
        passcode: PASSCODE,
        sound,
        getScore: () => suiteScore,
        addScore: (pts) => {
            suiteScore += pts;
            if (suiteScore >= 1200) syncStampIfReady();
        },
        onMiss: () => {},
        jobLadder: [
            { minScore: 0, title: '自重スクワット見習い' },
            { minScore: 1000, title: '累積和トレーナー' },
            { minScore: 2200, title: '無限ループ脱出師範' },
            { minScore: 3400, title: '天国美筋デバッグ神' }
        ],
        cramFormulas: [
            { head: '累積和の初期化位置', body: 'total ← 0 は必ずループの【外（直前）】！中に入れると毎周リセットされて大惨事！' },
            { head: 'カウンタループの回数', body: '「2から10まで2ずつ増やす」→ i = 2, 4, 6, 8, 10 の5回実行（終了値10も含む!）' },
            { head: '条件ループ(while)の罠', body: 'ループ末尾で n ← n + 1 すると、抜けた直後の n は最後に足した値より「+1」大きい！' },
            { head: '無限ループの2大原因', body: '① 条件に使う変数の更新忘れ ／ ② 条件の向き逆転（いつまでも真のまま終わらない！）' }
        ],
        diagnoseMistake: (q) => {
            if (['ア', 'イ', 'ウ', 'エ'].includes(q.label)) {
                return { id: 'for_sum', name: 'カウンタループ増分・累積和ズレ症', tip: '「○から△まで□ずつ増やす」は両端を含む！トレース表を1周ずつ書けば確実！' };
            }
            if (['オ', 'カ'].includes(q.label)) {
                return { id: 'while_end', name: 'while終了直後カウンタ1ズレ病', tip: '最後に n ← n + 1 を実行してから条件が偽になって抜ける！抜けた瞬間の値を確認！' };
            }
            return { id: 'inf_loop', name: '無限ループ＆break挙動見落とし症', tip: '条件が偽になる方向に変数を更新しないと一生終わらない無限ループになる！' };
        },
        problemSets: [
            {
                shortName: '類題1（基本）：増分カウンタループ ＆ 累積和トレース（配列なし）',
                badge: '天使猫DNCLコード・1周ごとのトレース表（全7空欄）',
                rescueSteps: [
                    { head: 'STEP 1：初期化は必ずループの外', body: '合計変数 <code>total ← 0</code> をループの前に置く！中に入れると毎周0に戻ってしまう！' },
                    { head: 'STEP 2：2ずつ増やす値を列挙', body: '2から10まで2ずつ → <code>i = 2, 4, 6, 8, 10</code> のちょうど<b>5回</b>！' },
                    { head: 'STEP 3：表1で累積和を1行ずつ足す', body: '0 → +2(2) → +4(6) → +6(<b>12</b>) → +8(20) → +10(<b>30</b>)！' }
                ],
                passageHtml: `
                    <p class="ls-passage-text">
                        決まった回数だけ同じ処理を繰り返す構文を <span class="ls-blank-chip" id="ls-chip-0">ア</span>（カウンタループ）という。<strong>図1</strong>は「2から10までの偶数の合計」を求めるDNCLプログラムである。合計を蓄える変数 <code>total</code> は、繰り返しが始まる前にあらかじめ <span class="ls-blank-chip" id="ls-chip-1">イ</span> で初期設定しておく必要がある。
                    </p>

                    <div class="ls-figure-box">
                        <div class="ls-figure-title">🏋️ 図1：美筋天使猫の偶数スクワット累積和DNCL ＆ 表1：トレース表</div>
                        <div class="ls-img-figure">
                            <img src="./squat_title.jpg" alt="美筋天使猫" class="ls-img-thumb">
                            <div style="flex:1;min-width:220px;">
                                <div class="ls-code-mock">total ← ［イ］
i を 2 から 10 まで 2 ずつ増やしながら繰り返す:
    total ← total + ［ウ］
表示する(total)</div>
                            </div>
                        </div>
                        <table class="ls-table" style="margin-top:8px;">
                            <thead><tr><th>周回</th><th>変数 i</th><th>計算 (total + i)</th><th>更新後の total</th></tr></thead>
                            <tbody>
                                <tr><td>開始前</td><td>-</td><td>ループ外で初期化</td><td>0</td></tr>
                                <tr><td>1周目</td><td>2</td><td>0 + 2</td><td>2</td></tr>
                                <tr><td>2周目</td><td>4</td><td>2 + 4</td><td>6</td></tr>
                                <tr><td>3周目</td><td>6</td><td>6 + 6</td><td class="hl-blank">［オ］</td></tr>
                                <tr><td>4周目</td><td>8</td><td>12 + 8</td><td>20</td></tr>
                                <tr><td>5周目</td><td>10</td><td>20 + 10</td><td class="hl-blank">［カ］</td></tr>
                            </tbody>
                        </table>
                    </div>

                    <p class="ls-passage-text">
                        <strong>図1</strong>のループ内では <code>total ← total +</code> <span class="ls-blank-chip" id="ls-chip-2">ウ</span> として値を積み上げる。繰り返しは <code>i = 2, 4, 6, 8, 10</code> の合計 <span class="ls-blank-chip" id="ls-chip-3">エ</span> 回実行され、<strong>表1</strong>の3周目終了時の <code>total</code> は <span class="ls-blank-chip" id="ls-chip-4">オ</span>、最終表示される <code>total</code> は <span class="ls-blank-chip" id="ls-chip-5">カ</span> である。なお、仮に誤って <code>total ← 0</code> を<strong>ループの内側（先頭）</strong>に書いてしまうと、最後に表示される値は <span class="ls-blank-chip" id="ls-chip-6">キ</span> になってしまう。
                    </p>
                `,
                blanks: [
                    { label: 'ア', title: '空欄［ア］：同じ処理を条件や回数に応じて繰り返す基本制御構造', opts: ['反復構造', '順次構造', '選択構造', '再帰構造'], ans: 0, hint: '構造化プログラミング3大構造（順次・選択・［?］）の繰り返し担当！', exp: '処理を繰り返す制御構造を<strong>反復構造</strong>（繰り返し）といいます。' },
                    { label: 'イ', title: '空欄［イ］：累積和を計算する前に total へ設定する初期値（図1）', opts: ['0', '1', '2', '10'], ans: 0, hint: '足し算のスタート値は何も足していない状態の数値！', exp: '和を求める変数は必ずループの外で <strong>0</strong> に初期化します（積なら1）。' },
                    { label: 'ウ', title: '空欄［ウ］：各周回で total に足し合わせる変数（図1コード）', opts: ['i', '2', '10', 'total'], ans: 0, hint: '2, 4, 6, 8, 10 と変化していくループ変数をそのまま足そう！', exp: 'ループ変数 <strong>i</strong> を毎周足し込むことで 2+4+6+8+10 の累積和が得られます。' },
                    { label: 'エ', title: '空欄［エ］：「2から10まで2ずつ増やす」ループが実行される総回数', opts: ['5', '4', '6', '10'], ans: 0, hint: '表1の1周目〜5周目（i=2, 4, 6, 8, 10）を数えよう！', exp: '終了値10も含むため 2, 4, 6, 8, 10 の <strong>5回</strong> 実行されます。' },
                    { label: 'オ', title: '空欄［オ］：表1の3周目（i=6）終了後の total の値', opts: ['12', '6', '10', '18'], ans: 0, hint: '2周目までの 6 に、3周目の i=6 を足すよ！', exp: '6 ＋ 6 ＝ <strong>12</strong> となります。' },
                    { label: 'カ', title: '空欄［カ］：表1の5周目（i=10）終了後に最終的に表示される total', opts: ['30', '20', '28', '55'], ans: 0, hint: '4周目の 20 に最後の i=10 を足した値！', exp: '20 ＋ 10 ＝ <strong>30</strong> が最終表示されます。' },
                    { label: 'キ', title: '空欄［キ］：誤って total ← 0 をループ内先頭に書いたとき最終表示される値', opts: ['10', '0', '20', '30'], ans: 0, hint: '毎周0にリセットされるので、最後の5周目（0 + 10）だけが残るよ！', exp: '毎回0に戻るため、最終周の <code>0 + 10 = <strong>10</strong></code> だけが表示されます。' }
                ]
            },
            {
                shortName: '類題2（応用）：条件ループ（while）の終了時トレース ＆ 無限ループ回避',
                badge: 'while制御フローチャートSVG・1周ごとのトレース表（全6空欄）',
                rescueSteps: [
                    { head: 'STEP 1：いつまで繰り返すか確認', body: '条件 <code>sum &lt; 20</code> が<b>真(YES)の間</b>だけ繰り返す！20以上になったら偽(NO)で脱出！' },
                    { head: 'STEP 2：表1で6周目まで厳密追跡', body: 'sum: 0→1→3→6→10→15→<b>21</b>（20以上になった！）。この6周目の最後にも <code>n ← n + 1</code> が動くので n は <b>7</b>！' },
                    { head: 'STEP 3：無限ループ＆break', body: '<code>n ← n + 1</code> や <code>sum</code> 更新を忘れると<b>無限ループ</b>！強制中断は<b>抜ける(break)</b>！' }
                ],
                passageHtml: `
                    <p class="ls-passage-text">
                        「合計が20以上になるまで1から順に整数を足し続ける」ように、あらかじめ繰り返し回数が決まっていない場合は<strong>図1</strong>のような <span class="ls-blank-chip" id="ls-chip-0">ア</span> ループ（<code>条件 の間繰り返す:</code>）を用いる。図1は前判定型であり、最初の判定で条件が偽だった場合はループ内が <span class="ls-blank-chip" id="ls-chip-1">イ</span> 回も実行されない。
                    </p>

                    <div class="ls-figure-box">
                        <div class="ls-figure-title">🔁 図1：while条件ループ制御フロー ＆ 表1：sum &lt; 20 のトレース表</div>
                        <div class="ls-fig-grid2">
                            <div class="ls-fig-sub">
                                <div class="ls-fig-cap">図1：前判定条件ループの流れ</div>
                                <svg class="ls-svg-light" viewBox="0 0 250 130" aria-label="whileループフローチャート">
                                    <rect x="65" y="6" width="120" height="22" rx="4" fill="#dbeafe" stroke="#2563eb"/>
                                    <text x="125" y="20" text-anchor="middle" font-size="8.5" font-weight="800" fill="#1e3a8a">sum ← 0, n ← 1</text>
                                    <line x1="125" y1="28" x2="125" y2="40" stroke="#334155" stroke-width="1.6"/>
                                    <polygon points="125,40 194,60 125,80 56,60" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>
                                    <text x="125" y="63" text-anchor="middle" font-size="8.5" font-weight="800" fill="#92400e">sum &lt; 20 ?</text>
                                    <line x1="125" y1="80" x2="125" y2="94" stroke="#16a34a" stroke-width="1.8"/>
                                    <text x="132" y="90" font-size="8" font-weight="800" fill="#15803d">真(YES)</text>
                                    <rect x="52" y="94" width="146" height="28" rx="5" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
                                    <text x="125" y="106" text-anchor="middle" font-size="8" font-weight="800" fill="#14532d">sum ← sum + n</text>
                                    <text x="125" y="117" text-anchor="middle" font-size="8" font-weight="800" fill="#14532d">n ← n + 1</text>
                                    <path d="M52 108 L20 108 L20 60 L56 60" fill="none" stroke="#16a34a" stroke-width="1.6"/>
                                    <path d="M194 60 L226 60 L226 114" fill="none" stroke="#dc2626" stroke-width="1.6"/>
                                    <text x="220" y="54" text-anchor="middle" font-size="8" font-weight="800" fill="#dc2626">偽(NO)</text>
                                    <text x="226" y="125" text-anchor="middle" font-size="8" font-weight="800" fill="#991b1b">終了</text>
                                </svg>
                            </div>
                            <div class="ls-fig-sub">
                                <div class="ls-fig-cap">表1：1周ごとの変数変化</div>
                                <table class="ls-table">
                                    <thead><tr><th>周</th><th>判定(sum&lt;20)</th><th>新sum</th><th>新n</th></tr></thead>
                                    <tbody>
                                        <tr><td>1〜4</td><td>真 (0→10)</td><td>10</td><td>5</td></tr>
                                        <tr><td>5周</td><td>真 (10&lt;20)</td><td>15</td><td>6</td></tr>
                                        <tr><td>6周</td><td>真 (15&lt;20)</td><td class="hl-blank">［ウ］</td><td class="hl-blank">［エ］</td></tr>
                                        <tr><td>次</td><td>偽 (終了!)</td><td>-</td><td>-</td></tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>

                    <p class="ls-passage-text">
                        <strong>図1・表1</strong>をトレースすると、6周目の処理を終えた直後に <code>sum</code> は <span class="ls-blank-chip" id="ls-chip-2">ウ</span>、<code>n</code> は <span class="ls-blank-chip" id="ls-chip-3">エ</span> となり、次の判定で <code>sum &lt; 20</code> が偽となってループが終了する。もし図1のループ内で <code>sum</code> の更新行をうっかり書き忘れると条件がずっと真のまま終わらない <span class="ls-blank-chip" id="ls-chip-4">オ</span> が発生する。また、ループの途中で特定条件を満たした瞬間に繰り返しを強制終了させる命令はDNCLで <span class="ls-blank-chip" id="ls-chip-5">カ</span>（break）と記述する。
                    </p>
                `,
                blanks: [
                    { label: 'ア', title: '空欄［ア］：指定条件が真である間ずっと処理を繰り返すループ（図1）', opts: ['条件', '固定', '単発', '並列'], ans: 0, hint: 'while文は回数ではなく「条件」で継続を決めるループ！', exp: '条件式の真偽で継続を制御する構文を<strong>条件</strong>ループ（while文）といいます。' },
                    { label: 'イ', title: '空欄［イ］：前判定型ループで最初の条件判定が最初から偽だったときの実行回数', opts: ['0', '1', '2', '無限'], ans: 0, hint: '処理に入る「前」に判定するので、最初から偽なら一度も中に入らない！', exp: '前判定型では初回から条件が偽のとき <strong>0回</strong>（一度も実行せず終了）になります。' },
                    { label: 'ウ', title: '空欄［ウ］：表1の6周目（5周目後 sum=15, n=6）終了時の sum の値', opts: ['21', '15', '20', '28'], ans: 0, hint: '5周目終了時の sum=15 に n=6 を足すよ！', exp: '15 ＋ 6 ＝ <strong>21</strong> となり、20以上になったため次で終了します。' },
                    { label: 'エ', title: '空欄［エ］：表1の6周目終了後、ループを抜けた直後の変数 n の値', opts: ['7', '6', '5', '21'], ans: 0, hint: '6周目の最後にも n ← n + 1 が実行される点に注意！（6ではない！）', exp: '6を足した直後に <code>n ← 6 + 1 = <strong>7</strong></code> となってからループを抜けます。' },
                    { label: 'オ', title: '空欄［オ］：条件に関わる変数の更新忘れ等で処理が永遠に止まらないバグ', opts: ['無限ループ', '範囲外参照', '丸め誤差', 'デッドロック'], ans: 0, hint: '天使猫のエンドレス・スクワット地獄の原因そのもの！', exp: '終了条件が永久に満たされず回り続けるバグを<strong>無限ループ</strong>といいます。' },
                    { label: 'カ', title: '空欄［カ］：ループの途中で即座に繰り返しを打ち切って脱出するDNCL命令', opts: ['抜ける', '戻す', '表示する', '初期化する'], ans: 0, hint: 'Python/JS の break にあたる共通テストDNCLの日本語命令！', exp: 'ループを途中中断するDNCL表記は<strong>抜ける</strong>（break）です。' }
                ]
            }
        ],
        redPenCases: [
            {
                id: 'sq-rp1', tab: '答案1：ループ内で初期化リセット', student: '🏋️ 筋トレ初心者猫の答案',
                intro: '1から5までの合計がなぜか「5」になってしまった！<strong>間違い箇所をタップ</strong>せよ！',
                segments: [
                    { text: '1から5までの合計を求めるため、i を 1 から 5 まで 1 ずつ増やすループを書いたニャ。', isWrong: false },
                    { text: 'ループの内側先頭に total ← 0 を書いて、その直後に total ← total + i を書いたニャ！', isWrong: true },
                    { text: '本来はループに入る前（外側）で1回だけ total ← 0 と初期化すべきだったニャ。', isWrong: false }
                ],
                tsukkomiPrompt: '🖍️ total ← 0 の正しい配置を指摘せよ！',
                tsukkomiOpts: [
                    'ループ内に total ← 0 を置くと毎周0に消される！ループの外（直前）へ移せ！',
                    'ループ内に total ← 1 を置けば1から5の合計が15になる！',
                    'total は初期化せず空っぽのまま足し算するのが正しい！'
                ],
                tsukkomiAns: 0,
                diag: { id: 'for_sum', name: 'ループ内初期化リセット病', tip: '合計変数 total ← 0 やカウント変数 cnt ← 0 は必ずループの外側（直前）で初期化！' },
                exp: 'ループの中で初期化すると毎周リセットされ、最終周の <code>0 + 5 = 5</code> しか残りません！'
            },
            {
                id: 'sq-rp2', tab: '答案2：無限スクワット発生！', student: '👼 鬼教官天使猫の答案',
                intro: '10回スクワットしたら終わるはずのwhile文が永遠に終わらない！<strong>間違い箇所をタップ</strong>せよ！',
                segments: [
                    { text: '最初は count ← 0 と初期化し、(count < 10) の間繰り返すループを作ったニャ。', isWrong: false },
                    { text: 'ループ内で「スクワット1回！」と表示するだけで count ← count + 1 を書き忘れたニャ！', isWrong: true },
                    { text: 'count がずっと 0 のままなので条件が永遠に真となり無限ループ地獄になったニャ。', isWrong: false }
                ],
                tsukkomiPrompt: '🖍️ 無限ループを止める必須の1行を入れろ！',
                tsukkomiOpts: [
                    'ループ内で count ← count + 1 を更新しないと条件が偽にならず無限ループになる！',
                    '条件を (count >= 0) に変えれば10回で綺麗に止まる！',
                    'while文は自動で count を増やしてくれるので更新行は不要だ！'
                ],
                tsukkomiAns: 0,
                diag: { id: 'inf_loop', name: 'while更新忘れ無限ループ病', tip: '条件ループでは終了条件に近づく変数更新（count ← count + 1 等）が絶対必須！' },
                exp: '<code>count</code> が変化しないと <code>count &lt; 10</code> がずっと真のまま無限ループになります！'
            },
            {
                id: 'sq-rp3', tab: '答案3：積の初期値を0にする罠', student: '🐱 うっかり計算猫の答案',
                intro: '1×2×3×4（階乗）をループで計算したら答えが 0 になってしまった！<strong>間違い箇所をタップ</strong>せよ！',
                segments: [
                    { text: '1から4までの積（階乗：24）をループで計算するプログラムを組んだニャ。', isWrong: false },
                    { text: '和のときと同じく、ループ前に ans ← 0 と初期化して ans ← ans × i を繰り返したニャ！', isWrong: true },
                    { text: '掛け算の初期値を0にすると何を掛けてもずっと0なので、積の初期値は 1 にするニャ。', isWrong: false }
                ],
                tsukkomiPrompt: '🖍️ 掛け算（累積積）の正しい初期値を教えろ！',
                tsukkomiOpts: [
                    '0に何を掛けてもずっと0！掛け算（積・階乗）の初期値は必ず「1」にせよ！',
                    '掛け算の初期値は -1 にすればプラスの24になる！',
                    'ループの増分を 0 ずつ増やすにすれば掛け算が成功する！'
                ],
                tsukkomiAns: 0,
                diag: { id: 'for_sum', name: '累積和(0)⇔累積積(1)初期値ミス病', tip: '足し算の初期値＝0、掛け算（階乗など）の初期値＝1！' },
                exp: '累積和の初期値は <strong>0</strong>、累積積（階乗など）の初期値は <strong>1</strong> が鉄則です！'
            }
        ],
        generateSpeedQ: () => {
            const pool = [
                { tag: '初期化', text: '累積和（足し算の合計）を求める変数の正しい初期値は？', o: ['0', '1', '-1', '10'], a: 0 },
                { tag: '初期化', text: '階乗など累積積（掛け算）を求める変数の正しい初期値は？', o: ['1', '0', '2', '-1'], a: 0 },
                { tag: '回数', text: '「iを1から10まで1ずつ増やす」ループの実行回数は？', o: ['10回', '9回', '11回', '5回'], a: 0 },
                { tag: '増分', text: '「iを1から9まで2ずつ増やす」ときのiの値は全部で何個？', o: ['5個', '4個', '9個', '8個'], a: 0 },
                { tag: '制御', text: 'ループを途中で強制中断して脱出するDNCL命令は？', o: ['抜ける', '戻す', '繰り返す', '表示する'], a: 0 },
                { tag: 'バグ', text: 'while文で変数の更新を忘れたときに起きる致命的バグは？', o: ['無限ループ', '丸め誤差', '文字化け', '桁落ち'], a: 0 },
                { tag: '前判定', text: '最初から条件が偽のwhileループは何回実行される？', o: ['0回', '1回', '2回', '無限回'], a: 0 }
            ];
            const p = pool[Math.floor(Math.random() * pool.length)];
            const ansTxt = p.o[p.a];
            const sh = [...p.o].sort(() => Math.random() - 0.5);
            return { tag: p.tag, text: p.text, opts: sh, ans: sh.indexOf(ansTxt) };
        },
        projectorQuestions: [
            { badge: 'LIVE Q1 // 初期化位置', q: '1〜5の合計を求めるループで「total ← 0」をループの内側先頭に書くと結果は？', choices: ['① 15', '② 5', '③ 0', '④ 無限ループ'], ans: 1, exp: '毎周0にリセットされるため、最後の5周目（0 + 5 = 5）だけが残る！' },
            { badge: 'LIVE Q2 // 増分ループ', q: '「iを2から10まで2ずつ増やしながら繰り返す」は何回実行される？', choices: ['① 4回', '② 5回', '③ 8回', '④ 10回'], ans: 1, exp: 'i = 2, 4, 6, 8, 10 の5回！（終了値10も含む！）' },
            { badge: 'LIVE Q3 // 和と積の初期値', q: '累積和の初期値と、階乗（累積積）の初期値の正しい組合せは？', choices: ['① 和=0 / 積=0', '② 和=0 / 積=1', '③ 和=1 / 積=0', '④ 和=1 / 積=1'], ans: 1, exp: '足し算は0スタート、掛け算は1スタート（0スタートだとずっと0！）' },
            { badge: 'LIVE Q4 // while終了時', q: 'sum=0, n=1 から (sum<6)の間 sum←sum+n, n←n+1。終了直後の n は？', choices: ['① 3', '② 4', '③ 5', '④ 6'], ans: 1, exp: 'n=1(sum=1,n=2)→n=2(sum=3,n=3)→n=3(sum=6,n=4)で終了！答えは4！' },
            { badge: 'LIVE Q5 // 途中脱出', q: 'ループの途中で条件を満たしたとき即座に繰り返しを終わらせるDNCL命令は？', choices: ['① 抜ける', '② 戻す', '③ 終わる', '④ 飛ばす'], ans: 0, exp: 'Python/JSの break に相当するDNCL命令は「抜ける」！' }
        ]
    });

    window.appExamSuite = suite;
    const bindBtns = () => {
        document.getElementById('btn-suite-mock')?.addEventListener('click', () => suite.openMock());
        document.getElementById('btn-suite-hub')?.addEventListener('click', () => suite.openHub());
        document.querySelectorAll('[data-suite-open="mock"]').forEach((b) => b.addEventListener('click', () => suite.openMock()));
        document.querySelectorAll('[data-suite-open="hub"]').forEach((b) => b.addEventListener('click', () => suite.openHub()));
    };
    if (document.readyState === 'loading') window.addEventListener('DOMContentLoaded', bindBtns);
    else bindBtns();
})();
