import { useState } from 'react';
import SignUpPage from './SignUpPage';
import SignUpComplete from './SignUpComplete';
import type { UserData } from './SignUpPage';

// 상품 데이터
const products = [
  { id: 1, name: '미니멀 가죽 지갑', price: 49000, originalPrice: 65000, category: '액세서리', emoji: '👛', badge: 'BEST', rating: 4.8, reviews: 124 },
  { id: 2, name: '오버핏 코튼 티셔츠', price: 29000, originalPrice: null, category: '의류', emoji: '👕', badge: 'NEW', rating: 4.5, reviews: 89 },
  { id: 3, name: '와이드 데님 팬츠', price: 59000, originalPrice: 79000, category: '의류', emoji: '👖', badge: 'SALE', rating: 4.7, reviews: 203 },
  { id: 4, name: '클래식 스니커즈', price: 89000, originalPrice: null, category: '신발', emoji: '👟', badge: null, rating: 4.9, reviews: 312 },
  { id: 5, name: '캔버스 백팩', price: 45000, originalPrice: 55000, category: '가방', emoji: '🎒', badge: 'SALE', rating: 4.6, reviews: 156 },
  { id: 6, name: '실버 체인 목걸이', price: 35000, originalPrice: null, category: '액세서리', emoji: '📿', badge: 'NEW', rating: 4.4, reviews: 67 },
  { id: 7, name: '울 블렌드 코트', price: 159000, originalPrice: 199000, category: '의류', emoji: '🧥', badge: 'BEST', rating: 4.8, reviews: 278 },
  { id: 8, name: '선글라스 클래식', price: 42000, originalPrice: null, category: '액세서리', emoji: '🕶️', badge: null, rating: 4.3, reviews: 91 },
];

const categories = ['전체', '의류', '신발', '가방', '액세서리'];

type PageType = 'home' | 'signup' | 'signup-complete';

function formatPrice(price: number) {
  return price.toLocaleString() + '원';
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <i
          key={star}
          className={`fas fa-star text-xs ${star <= Math.round(rating) ? 'text-yellow-400' : 'text-gray-300 dark:text-gray-600'}`}
        ></i>
      ))}
      <span className="text-xs text-gray-500 dark:text-gray-400 ml-1">{rating}</span>
    </div>
  );
}

function ProductCard({ product, onAddToCart }: { product: typeof products[0]; onAddToCart: (product: typeof products[0]) => void }) {
  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : 0;

  return (
    <div className="group bg-white dark:bg-gray-800 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 dark:border-gray-700">
      <div className="relative bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-700 dark:to-gray-800 p-8 flex items-center justify-center h-52">
        <span className="text-7xl group-hover:scale-110 transition-transform duration-300">{product.emoji}</span>
        {product.badge && (
          <span className={`absolute top-3 left-3 px-2.5 py-1 rounded-full text-xs font-bold text-white ${
            product.badge === 'SALE' ? 'bg-red-500' :
            product.badge === 'NEW' ? 'bg-green-500' :
            'bg-blue-500'
          }`}>
            {product.badge}
          </span>
        )}
        {discount > 0 && (
          <span className="absolute top-3 right-3 bg-red-500 text-white px-2 py-1 rounded-full text-xs font-bold">
            -{discount}%
          </span>
        )}
        <button
          onClick={() => onAddToCart(product)}
          className="absolute bottom-3 right-3 w-10 h-10 bg-blue-500 hover:bg-blue-600 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 shadow-lg"
        >
          <i className="fas fa-cart-plus"></i>
        </button>
      </div>
      <div className="p-4">
        <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">{product.category}</p>
        <h3 className="font-semibold text-gray-800 dark:text-white mb-2 truncate">{product.name}</h3>
        <StarRating rating={product.rating} />
        <p className="text-xs text-gray-400 dark:text-gray-500 mb-2">({product.reviews}개 리뷰)</p>
        <div className="flex items-center gap-2">
          <span className="text-lg font-bold text-gray-900 dark:text-white">{formatPrice(product.price)}</span>
          {product.originalPrice && (
            <span className="text-sm text-gray-400 line-through">{formatPrice(product.originalPrice)}</span>
          )}
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageType>('home');
  const [signedUpUser, setSignedUpUser] = useState<UserData | null>(null);
  const [cart, setCart] = useState<typeof products>([]);
  const [selectedCategory, setSelectedCategory] = useState('전체');
  const [showCart, setShowCart] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = products.filter((p) => {
    const matchCategory = selectedCategory === '전체' || p.category === selectedCategory;
    const matchSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCategory && matchSearch;
  });

  const addToCart = (product: typeof products[0]) => {
    setCart([...cart, product]);
  };

  const removeFromCart = (index: number) => {
    setCart(cart.filter((_, i) => i !== index));
  };

  const cartTotal = cart.reduce((sum, item) => sum + item.price, 0);

  const handleSignUp = (userData: UserData) => {
    setSignedUpUser(userData);
    setCurrentPage('signup-complete');
  };

  // 회원가입 페이지
  if (currentPage === 'signup') {
    return <SignUpPage onClose={() => setCurrentPage('home')} onSignUp={handleSignUp} />;
  }

  // 회원가입 완료 페이지
  if (currentPage === 'signup-complete' && signedUpUser) {
    return <SignUpComplete userData={signedUpUser} onGoHome={() => setCurrentPage('home')} />;
  }

  // 메인 쇼핑몰 페이지
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* 상단 배너 */}
      <div className="bg-gray-900 text-white text-center py-2 text-sm">
        <p>🎉 신규 회원 10% 할인 쿠폰 | 무료배송 이벤트 진행중!</p>
      </div>

      {/* 헤더 */}
      <header className="bg-white dark:bg-gray-800 shadow-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          {/* 로고 */}
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setCurrentPage('home')}>
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
              <i className="fas fa-store text-white text-lg"></i>
            </div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              MyShop
            </h1>
          </div>

          {/* 검색바 */}
          <div className="hidden md:flex flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <input
                type="text"
                placeholder="검색어를 입력하세요..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-full border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <i className="fas fa-search absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"></i>
            </div>
          </div>

          {/* 우측 메뉴 */}
          <div className="flex items-center gap-4">
            <button className="hidden sm:block text-gray-600 dark:text-gray-300 hover:text-blue-500 transition-colors">
              <i className="fas fa-heart text-xl"></i>
            </button>
            {signedUpUser ? (
              <div className="hidden sm:flex items-center gap-2">
                <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                  <i className="fas fa-user text-blue-500 text-sm"></i>
                </div>
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{signedUpUser.name}님</span>
              </div>
            ) : (
              <button
                onClick={() => setCurrentPage('signup')}
                className="hidden sm:flex items-center gap-1.5 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-full text-sm font-medium transition-colors"
              >
                <i className="fas fa-user-plus text-xs"></i>
                회원가입
              </button>
            )}
            <button
              onClick={() => setShowCart(!showCart)}
              className="relative text-gray-600 dark:text-gray-300 hover:text-blue-500 transition-colors"
            >
              <i className="fas fa-shopping-cart text-xl"></i>
              {cart.length > 0 && (
                <span className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-bold">
                  {cart.length}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* 히어로 배너 */}
      <section className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-500 text-white">
        <div className="max-w-7xl mx-auto px-4 py-16 md:py-24 flex items-center">
          <div className="max-w-xl">
            <span className="inline-block bg-white/20 backdrop-blur-sm px-4 py-1.5 rounded-full text-sm font-medium mb-4">
              ✨ 2026 봄 시즌 신상
            </span>
            <h2 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
              당신의 스타일을<br />
              <span className="text-yellow-300">더 특별하게</span>
            </h2>
            <p className="text-white/80 text-lg mb-8">
              엄선된 트렌디한 아이템들을 만나보세요.<br />
              지금 구매하면 무료배송 + 10% 할인!
            </p>
            <div className="flex gap-3 flex-wrap">
              <button className="bg-white text-blue-600 px-8 py-3 rounded-full font-bold hover:bg-yellow-300 hover:text-gray-900 transition-all shadow-lg">
                쇼핑 시작하기
              </button>
              <button
                onClick={() => setCurrentPage('signup')}
                className="border-2 border-white text-white px-8 py-3 rounded-full font-bold hover:bg-white hover:text-blue-600 transition-all"
              >
                회원가입
              </button>
            </div>
          </div>
          <div className="hidden lg:flex text-9xl ml-auto opacity-80">
            🛍️
          </div>
        </div>
      </section>

      {/* 카테고리 */}
      <section className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex items-center gap-3 overflow-x-auto pb-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2.5 rounded-full font-medium whitespace-nowrap transition-all ${
                selectedCategory === cat
                  ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/30'
                  : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-700'
              }`}
            >
              {cat === '전체' && '🏷️ '}
              {cat === '의류' && '👕 '}
              {cat === '신발' && '👟 '}
              {cat === '가방' && '🎒 '}
              {cat === '액세서리' && '💎 '}
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* 상품 목록 */}
      <section className="max-w-7xl mx-auto px-4 pb-16">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-2xl font-bold text-gray-800 dark:text-white">
            {selectedCategory === '전체' ? '전체 상품' : selectedCategory}
            <span className="text-blue-500 ml-2">({filteredProducts.length})</span>
          </h3>
          <select className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg px-3 py-2 text-sm text-gray-600 dark:text-gray-300">
            <option>인기순</option>
            <option>낮은 가격순</option>
            <option>높은 가격순</option>
            <option>최신순</option>
          </select>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="text-center py-16">
            <span className="text-6xl mb-4 block">🔍</span>
            <p className="text-gray-500 dark:text-gray-400 text-lg">검색 결과가 없습니다.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} onAddToCart={addToCart} />
            ))}
          </div>
        )}
      </section>

      {/* 프로모션 배너 */}
      <section className="max-w-7xl mx-auto px-4 pb-16">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-gradient-to-br from-orange-400 to-pink-500 rounded-2xl p-8 text-white">
            <span className="text-4xl mb-3 block">🔥</span>
            <h4 className="text-2xl font-bold mb-2">타임 세일</h4>
            <p className="text-white/80 mb-4">매일 오후 2시! 최대 50% 할인</p>
            <button className="bg-white text-orange-500 px-6 py-2 rounded-full font-bold hover:bg-orange-100 transition-colors">
              바로 가기 →
            </button>
          </div>
          <div className="bg-gradient-to-br from-green-400 to-teal-500 rounded-2xl p-8 text-white">
            <span className="text-4xl mb-3 block">🎁</span>
            <h4 className="text-2xl font-bold mb-2">신규 회원 혜택</h4>
            <p className="text-white/80 mb-4">가입 즉시 5,000원 쿠폰 + 무료배송</p>
            <button
              onClick={() => setCurrentPage('signup')}
              className="bg-white text-green-500 px-6 py-2 rounded-full font-bold hover:bg-green-100 transition-colors"
            >
              가입하기 →
            </button>
          </div>
        </div>
      </section>

      {/* 푸터 */}
      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                  <i className="fas fa-store text-white text-sm"></i>
                </div>
                <span className="text-white font-bold text-lg">MyShop</span>
              </div>
              <p className="text-sm">당신의 스타일을 더 특별하게 만들어 드립니다.</p>
            </div>
            <div>
              <h5 className="text-white font-semibold mb-3">고객 서비스</h5>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">자주 묻는 질문</a></li>
                <li><a href="#" className="hover:text-white transition-colors">배송 안내</a></li>
                <li><a href="#" className="hover:text-white transition-colors">교환/반품</a></li>
                <li><a href="#" className="hover:text-white transition-colors">1:1 문의</a></li>
              </ul>
            </div>
            <div>
              <h5 className="text-white font-semibold mb-3">회사 정보</h5>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">회사 소개</a></li>
                <li><a href="#" className="hover:text-white transition-colors">이용약관</a></li>
                <li><a href="#" className="hover:text-white transition-colors">개인정보처리방침</a></li>
              </ul>
            </div>
            <div>
              <h5 className="text-white font-semibold mb-3">연락처</h5>
              <ul className="space-y-2 text-sm">
                <li><i className="fas fa-phone mr-2"></i>1588-0000</li>
                <li><i className="fas fa-envelope mr-2"></i>help@myshop.com</li>
                <li><i className="fas fa-clock mr-2"></i>평일 09:00 ~ 18:00</li>
              </ul>
              <div className="flex gap-3 mt-4">
                <a href="#" className="w-8 h-8 bg-gray-700 hover:bg-blue-500 rounded-full flex items-center justify-center transition-colors">
                  <i className="fab fa-instagram text-white text-sm"></i>
                </a>
                <a href="#" className="w-8 h-8 bg-gray-700 hover:bg-blue-500 rounded-full flex items-center justify-center transition-colors">
                  <i className="fab fa-facebook-f text-white text-sm"></i>
                </a>
                <a href="#" className="w-8 h-8 bg-gray-700 hover:bg-blue-500 rounded-full flex items-center justify-center transition-colors">
                  <i className="fab fa-youtube text-white text-sm"></i>
                </a>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-6 text-center text-sm">
            <p>© 2026 MyShop. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* 장바구니 사이드 패널 */}
      {showCart && (
        <div className="fixed inset-0 z-50">
          <div className="absolute inset-0 bg-black/50" onClick={() => setShowCart(false)}></div>
          <div className="absolute right-0 top-0 h-full w-full max-w-md bg-white dark:bg-gray-800 shadow-2xl flex flex-col">
            <div className="flex items-center justify-between p-5 border-b border-gray-200 dark:border-gray-700">
              <h3 className="text-xl font-bold text-gray-800 dark:text-white flex items-center gap-2">
                <i className="fas fa-shopping-cart text-blue-500"></i>
                장바구니
                <span className="text-sm font-normal text-gray-500">({cart.length}개)</span>
              </h3>
              <button onClick={() => setShowCart(false)} className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 dark:hover:bg-gray-700">
                <i className="fas fa-times text-gray-500"></i>
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-5">
              {cart.length === 0 ? (
                <div className="text-center py-16">
                  <span className="text-6xl block mb-4">🛒</span>
                  <p className="text-gray-500 dark:text-gray-400">장바구니가 비어있습니다.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {cart.map((item, index) => (
                    <div key={index} className="flex items-center gap-3 bg-gray-50 dark:bg-gray-700 rounded-xl p-3">
                      <span className="text-3xl">{item.emoji}</span>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-gray-800 dark:text-white text-sm truncate">{item.name}</p>
                        <p className="text-blue-500 font-bold text-sm">{formatPrice(item.price)}</p>
                      </div>
                      <button
                        onClick={() => removeFromCart(index)}
                        className="w-7 h-7 flex items-center justify-center rounded-full bg-red-100 dark:bg-red-900/30 text-red-500 hover:bg-red-200 dark:hover:bg-red-900/50 transition-colors"
                      >
                        <i className="fas fa-times text-xs"></i>
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
            {cart.length > 0 && (
              <div className="border-t border-gray-200 dark:border-gray-700 p-5">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-gray-600 dark:text-gray-400">총 결제금액</span>
                  <span className="text-2xl font-bold text-gray-800 dark:text-white">{formatPrice(cartTotal)}</span>
                </div>
                <button className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-3.5 rounded-xl font-bold hover:opacity-90 transition-opacity shadow-lg">
                  결제하기 <i className="fas fa-arrow-right ml-2"></i>
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
