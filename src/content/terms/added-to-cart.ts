import type { Term } from "../schema";

const term: Term = {
  slug: "added-to-cart",
  nameKo: "장바구니 담기 확인",
  nameEn: "Added-to-cart confirmation",
  category: "layout-patterns",
  subcategory: "flow",
  aliases: ["담기 확인", "장바구니 담김 알림", "장바구니 추가 확인", "담았어요 창", "카트 피드백", "added to cart", "add to cart confirmation", "cart feedback", "added to bag", "mini cart"],
  tagline: "상품을 담은 뒤 무엇이 담겼는지 보이고 다음 길을 주는 확인",
  summary:
    "'장바구니 담기'를 누른 뒤 무엇이 담겼는지 확인시켜 주고, 쇼핑 계속·장바구니 보기·주문하기 중 다음 길을 고르게 하는 흐름. 닐슨 노먼 그룹(Page Laubheimer, 2018)은 장바구니 아이콘의 개수 배지(가능하면 소계도)에 더해 더 눈에 띄는 두 번째 표시를 쓰라고 하며, 금방 저절로 사라지는 겹침 창은 담긴 것을 다시 볼 수 없게 해 피하라고 한다. 권하는 방식은 상품 정보를 가리지 않고 저절로 사라지지 않는 겹침 창·팝오버, 상품 화면 위쪽의 배너, 또는 '장바구니 보기·주문하기·쇼핑 계속' 버튼이 있는 사이 화면이고, 어느 쪽이든 상품 사진(고른 옵션대로)·이름·가격·담은 수량·고른 옵션을 보이라고 한다. 시험에서 많은 참가자가 실수로 같은 상품을 거듭 담았다며, 담기 버튼 옆에 이미 담겼다는 말을 두고 버튼 이름을 '하나 더 담기'처럼 바꾸라고 한다. 베이마드 연구소는 담은 뒤 사용자가 쇼핑 계속·장바구니 확인·바로 주문 중 하나를 원하며, 확인 화면의 길이 불분명하거나 이름이 모호하면 어디로 갈지 헤맨다고 한다.",
  usage: [
    "쇼핑몰 상품 화면의 '담기' 뒤. 아이콘 배지만으로는 부족하고 더 눈에 띄는 확인을 함께(닐슨 노먼 그룹).",
    "저절로 사라지지 않는 확인 창에 사진·이름·가격·수량·옵션과 '장바구니 보기'·'주문하기'·'쇼핑 계속'(닐슨 노먼 그룹·베이마드).",
    "담은 뒤 담기 버튼을 '하나 더 담기'로 바꾸고 옆에 '장바구니에 1개 있어요'(닐슨 노먼 그룹).",
  ],
  confusables: [
    { slug: "toast", diff: "토스트는 글 한 줄을 띄웠다가 저절로 사라진다 — 닐슨 노먼 그룹은 담기 확인에 금방 사라지는 겹침 창을 피하라고 한다. 담기 확인은 담긴 상품 정보와 다음 길을 사용자가 닫을 때까지 보여 준다." },
    { slug: "badge", diff: "배지는 장바구니 아이콘 위의 개수 표시 하나다. 닐슨 노먼 그룹은 배지만으로는 부족하다며 그보다 눈에 띄는 담기 확인을 함께 쓰라고 한다." },
    { slug: "shopping-cart", diff: "장바구니 화면은 담은 상품 전체를 모아 수량·합계를 고치는 화면이다. 담기 확인은 방금 담은 상품 하나를 확인시키고 장바구니로 갈지 고르게 하는 짧은 단계다." },
  ],
  prompts: {
    ko: "상품 화면에 장바구니 담기 확인을 만들어 줘. '장바구니 담기'를 누르면 머리줄 장바구니 아이콘 배지 수와 소계가 바뀌고, 상품 정보를 가리지 않는 확인 창(저절로 사라지지 않음)에 사진·이름·색·수량·가격과 '장바구니 보기'·'주문하기'·'쇼핑 계속' 버튼. 닫으면 담기 버튼으로 초점, 담기 버튼은 '하나 더 담기'로 바뀌고 옆에 '장바구니에 1개 있어요'.",
    en: "Add an added-to-cart confirmation to a product page: pressing 'Add to cart' updates the header cart badge count and subtotal, and opens a confirmation panel that doesn't cover the product info and doesn't disappear on its own, showing the image, name, colour, quantity, price and 'View cart', 'Check out' and 'Continue shopping' buttons. Closing it returns focus to the add button, which now reads 'Add another' with 'You have 1 in your cart' beside it.",
    wrong: [
      { text: "담으면 토스트로 알려 줘", slug: "toast", why: "잠깐 뜨고 사라지는 한 줄 알림이 나와 무엇이 담겼는지 다시 볼 수 없다. '저절로 사라지지 않는 담기 확인 창'이라고 말한다." },
      { text: "장바구니 아이콘에 숫자 붙여 줘", slug: "badge", why: "개수 배지만 나온다. 담긴 상품과 다음 길을 보여 주려면 '장바구니 담기 확인'." },
    ],
  },
  anatomy: {
    markup: [
      "머리줄 장바구니 링크(배지 수·소계) → 상품 정보 → '장바구니 담기' <button> → 확인 영역(<h3> '장바구니에 담았어요', 사진·이름·옵션·수량·가격, 버튼 셋, 닫기 버튼).",
    ],
    aria: [
      "장바구니 링크 이름에 개수와 소계를 함께 넣는다(예: '장바구니 1개, 18,000원').",
      "이 사전의 체험: 담으면 role=\"status\"로 담은 상품을 읽고, 확인 영역의 제목으로 초점을 옮긴다. 닫으면 담기 버튼으로 초점을 돌려준다.",
    ],
    keyboard: ["Tab으로 담기 버튼과 확인 영역의 버튼을 지나고, Esc 또는 닫기 버튼으로 닫는다(이 사전의 체험)."],
  },
  sources: [
    { title: "Nielsen Norman Group — Adding an Item to a Shopping Cart: Provide Clear, Persistent Feedback", url: "https://www.nngroup.com/articles/cart-feedback/" },
    { title: "Baymard Institute — Added to Cart Confirmation design examples", url: "https://baymard.com/ecommerce-design-examples/added-to-cart-confirmation" },
  ],
};

export default term;
