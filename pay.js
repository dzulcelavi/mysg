/* MYSG Advertise plans. Edit here.
   price: text shown on the card, e.g. 'SGD 99 / month'. Leave '' to show "Price Coming Soon".
   link:  HitPay payment link (e.g. https://securecheckout.hit-pay.com/...). Only HitPay links are accepted.
          Leave '' to keep the Pay Now button disabled ("Coming Soon"). */
window.MYSG_PLANS = [
 {name:'Featured Listing', desc:'Your business at the top of its category with a Featured tag.', price:'', link:''},
 {name:'Home Banner Slot', desc:'Your own slide in the home screen banner, with your logo.', price:'', link:''},
 {name:'Category Top Spot', desc:'First place in one category, highlighted for visitors.', price:'', link:''},
];

/* Pay tab: main payment apps per country. pkg = Android app id (opens the app if installed, else the website). */
window.MYSG_PAYAPPS = {
 my:[
  {n:'Touch \'n Go', c:'#1E5BB8', d:'Tolls, parking, DuitNow QR', web:'https://www.touchngo.com.my', pkg:'my.com.tngdigital.ewallet'},
  {n:'DuitNow', c:'#6B3FA0', d:'Scan in any bank or e-wallet app', web:'https://www.duitnow.my'},
  {n:'Boost', c:'#C8102E', d:'E-wallet with cashback', web:'https://www.myboost.com.my', pkg:'my.com.myboost'},
  {n:'GrabPay', c:'#0B8A4A', d:'Rides, food and shops', web:'https://www.grab.com/my/pay/', pkg:'com.grabtaxi.passenger'},
  {n:'ShopeePay', c:'#E0661B', d:'In the Shopee app', web:'https://shopeepay.com.my', pkg:'com.shopee.my'},
  {n:'MAE', c:'#B88A00', d:'Maybank app, DuitNow QR', web:'https://www.maybank2u.com.my', pkg:'com.maybank2u.life'}
 ],
 sg:[
  {n:'PayNow', c:'#6B3FA0', d:'In every major bank app', web:'https://www.abs.org.sg/consumer-banking/pay-now'},
  {n:'PayLah!', c:'#C8102E', d:'DBS wallet, SGQR', web:'https://www.dbs.com.sg/personal/mobile/paylah/default.page', pkg:'com.dbs.dbspaylah'},
  {n:'NETS', c:'#1E5BB8', d:'Shops and hawkers', web:'https://www.nets.com.sg'},
  {n:'GrabPay', c:'#0B8A4A', d:'Rides, food and shops', web:'https://www.grab.com/sg/pay/', pkg:'com.grabtaxi.passenger'},
  {n:'ShopeePay', c:'#E0661B', d:'In the Shopee app', web:'https://shopee.sg', pkg:'com.shopee.sg'},
  {n:'YouTrip', c:'#5B4636', d:'Spend MYR at good rates', web:'https://www.youtrip.com'}
 ]
};
