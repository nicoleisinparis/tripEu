const Tools = () => {
  return (
    <div className="info">
      <h2>App工具</h2>
      <div className="bus">
        <div className="software">
          <img
            src="https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/e0/a8/8d/e0a88dfb-89fe-aa5b-1413-87f596915661/Placeholder.mill/400x400bb-75.webp"
            alt="ratp"
          />
          <p>巴黎公交軟體, 交通時間與購買電子票</p>
          <div className="phone">
            <a href="https://apps.apple.com/fr/app/%C3%AEle-de-france-mobilit%C3%A9s/id484527651">
              <img
                src="https://img.icons8.com/plasticine/100/iphone-x.png"
                alt="iphone-x"
              />
            </a>
            <a href="https://play.google.com/store/apps/details?id=com.applidium.vianavigo&hl=fr">
              <img
                src="https://img.icons8.com/plasticine/100/android-os.png"
                alt="android-os"
              />
            </a>
          </div>
        </div>
        <div className="software">
          <img src="https://zou.maregionsud.fr/public/media/logo/2026-04/zou-paca.svg_.png" />
          <p>南法公交軟體, 交通時間與購買電子票</p>
          <div className="phone">
            <a href="https://apps.apple.com/fr/app/allez-zou/id6754984440">
              <img
                src="https://img.icons8.com/plasticine/100/iphone-x.png"
                alt="iphone-x"
              />
            </a>
            <a href="https://play.google.com/store/apps/details?id=fr.maregionsud.zousibr">
              <img
                src="https://img.icons8.com/plasticine/100/android-os.png"
                alt="QR-code"
              />
            </a>
          </div>
        </div>

        <div className="software">
          <img src="https://res.cloudinary.com/dabohvtpk/image/upload/v1796215455/bolt_bfv7bo.png" />
          <p>計程車</p>
          <div className="phone">
            <a href="https://apps.apple.com/ee/app/bolt-request-a-ride/id675033630">
              <img
                src="https://img.icons8.com/plasticine/100/iphone-x.png"
                alt="iphone-x"
              />
            </a>
            <a href="https://play.google.com/store/apps/details?id=ee.mtakso.client">
              <img
                src="https://img.icons8.com/plasticine/100/android-os.png"
                alt="QR-code"
              />
            </a>
          </div>
        </div>
        <div className="software">
          <img src="https://res.cloudinary.com/dabohvtpk/image/upload/v1796322799/unnamed_ma7phg.webp" />
          <p>Toilets in Paris 巴黎廁所搜尋</p>
          <div className="phone">
            <a href="https://apps.apple.com/us/app/toilets-paris-restroom-paris/id1360510888">
              <img
                src="https://img.icons8.com/plasticine/100/iphone-x.png"
                alt="iphone-x"
              />
            </a>
            <a href="https://play.google.com/store/apps/details?id=com.magetys.sanisettes">
              <img
                src="https://img.icons8.com/plasticine/100/android-os.png"
                alt="QR-code"
              />
            </a>
          </div>
        </div>
      </div>
      <h2>飯店住宿</h2>
      <div className="hotel">
        <a
          href="https://www.booking.com/hotel/fr/echappee-lumineux-3-chambres-clim-centre-ville.zh-tw.html?aid=304142&label=mkt123sc-8cadc70f-6b99-49dc-9ccb-a99dd2673f20&sid=143b61d94a1fa912d2d8934de3ea18e0&all_sr_blocks=1458557901_417178353_6_0_0&checkin=2027-02-25&checkout=2027-03-01&dest_id=-1409631&dest_type=city&dist=0&group_adults=5&group_children=0&hapos=2&highlighted_blocks=1458557901_417178353_6_0_0&hpos=2&map=1&matching_block_id=1458557901_417178353_6_0_0&no_rooms=1&req_adults=5&req_children=0&room1=A%2CA%2CA%2CA%2CA&sb_price_type=total&sr_order=popularity&sr_pri_blocks=1458557901_417178353_6_0_0__60484&srepoch=1790593287&srpvid=5c504d6b50c60a22&type=total&ucfs=1&chal_t=1796213293435&force_referer=#map_closed"
          target="_blank"
          rel="hotel"
        >
          Echappée - Lumineux 3 chambres, Clim, Centre-ville
        </a>
        <br />
      </div>
      {/* <div className="ticket">
        <h2>火車票</h2>
        <a href="https://www.sncf-connect.com/redirect?pnrRef=PRTSFJ&name=HUANG&rfrr=VscMailConf_Travel_AftersaleWeb&redirection_type=TRIP_IMPORT">
          聖米歇爾車票
        </a>
        <br />
        <a href="https://www.sncf-connect.com/redirect?pnrRef=WM7VZT&name=HUANG&rfrr=VscMailConf_Travel_AftersaleWeb&redirection_type=TRIP_IMPORT">
          布魯賽爾車票
        </a>
        <br />
        <a href="https://www.sncf-connect.com/redirect?pnrRef=3DM555&name=HUANG&rfrr=VscMailConf_Travel_AftersaleWeb&redirection_type=TRIP_IMPORT">
          Wei Wen-chuan 南法去程車票
        </a>
        <br />
        <a href="https://www.sncf-connect.com/redirect?pnrRef=TBUGT8&name=LEE&rfrr=VscMailConf_Travel_AftersaleWeb&redirection_type=TRIP_IMPORT">
          另外4人南法去程車票
        </a>
        <br />
        <a href="https://www.sncf-connect.com/redirect?pnrRef=5RQ79P&name=HUANG&rfrr=VscMailConf_Travel_AftersaleWeb&redirection_type=TRIP_IMPORT">
          南法回程
        </a>
        <p>
          打開車票連結，往下拉到 <span> Qui voyage? </span>
          大家的名字下方有個 <span>"voir vos billets"</span>
          的按鈕。這時大家的車票會出現 然後選擇在自己的名字裡的
          <span> "Voir l'eubillet(PDF)" </span> 按鈕下載。
        </p>
        <p>
          回程 : 打開連結。火車時間上面按<span>"Trajet retour"</span>
          按鈕，跟著上面的方式繼續下載。
        </p>
      </div> */}
    </div>
  );
};
export default Tools;
