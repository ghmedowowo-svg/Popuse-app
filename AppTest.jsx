import React, { useState, useEffect, useMemo } from 'react';
import { createRoot } from 'react-dom/client';
import { supabase } from './supabase';
import {
  Home, Search, PlusCircle, MessageCircle, User, Bell, Heart,
  MapPin, ShieldCheck, CheckCircle2, XCircle, Clock, Filter,
  ChevronRight, ChevronLeft, Send, Trash2, Edit3, AlertTriangle,
  Settings, LogOut, Package, Calendar, Truck, Store, SlidersHorizontal,
  BarChart3, Users, Flag, Database, Globe, Star, Camera, Check, X, ArrowRight,
  Wallet, Percent, CreditCard, ArrowUpRight, ArrowDownLeft, Coins
} from 'lucide-react';

// ============================================================================
// POPUSE BRAND LOGO COMPONENT (Preserving Signature PopUse Emerald Green)
// ============================================================================
const PopUseLogo = ({ size = 'md', showTagline = false, light = false }) => {
  const dimensions = size === 'lg' ? 56 : size === 'sm' ? 32 : 40;
  const textSize = size === 'lg' ? 'text-3xl' : size === 'sm' ? 'text-xl' : 'text-2xl';
  return (
    <div className="flex items-center gap-2.5 select-none">
      <div
        style={{ width: dimensions, height: dimensions }}
        className={`rounded-2xl flex items-center justify-center shadow-md ${
          light ? 'bg-white text-[#16A34A]' : 'bg-gradient-to-br from-[#22C55E] to-[#15803D] text-white'
        }`}
      >
        <svg viewBox="0 0 48 48" className="w-7 h-7" fill="none">
          <path
            d="M15 36V14C15 11.7909 16.7909 10 19 10H27C31.9706 10 36 14.0294 36 19C36 23.9706 31.9706 28 27 28H15"
            stroke="currentColor"
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M27 33L33 38M33 38L27 43M33 38H21"
            stroke="currentColor"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <div>
        <div className={`font-black tracking-tight leading-none ${textSize} ${light ? 'text-white' : 'text-slate-900'}`}>
          Pop<span className={light ? 'text-[#DCFCE7]' : 'text-[#16A34A]'}>Use</span>
        </div>
        {showTagline && (
          <p className={`text-xs mt-1 ${light ? 'text-emerald-100' : 'text-slate-500'}`}>
            استأجر وأجّر في ليبيا
          </p>
        )}
      </div>
    </div>
  );
};

// ============================================================================
// TRANSLATIONS (ARABIC PRIMARY RTL + ENGLISH SECONDARY LTR)
// ============================================================================
const DICT = {
  ar: {
    dir: 'rtl',
    currency: 'د.ل',
    perDay: 'د.ل / يوم',
    perWeek: 'د.ل / أسبوع',
    home: 'الرئيسية',
    search: 'بحث',
    add: 'أضف غرض',
    messages: 'الرسائل',
    profile: 'حسابي',
    featured: 'أغراض مميزة في ليبيا',
    allCities: 'كل المدن الليبية',
    allCategories: 'الكل',
    requestBooking: 'طلب استئجار الغرض',
    pendingApproval: 'قيد انتظار موافقة المالك',
    approved: 'تمت الموافقة',
    rejected: 'مرفوض',
    selfPickup: 'استلام شخصي من المالك',
    deliveryOption: 'توصيل (يُحدد الاتفاق مع المالك لاحقاً)',
    deliveryNoteHint: 'ملاحظة: اختيار التوصيل يعني أن المالك سيحدد تفاصيل وترتيبات التوصيل معك بعد الموافقة.',
    myListings: 'إعلاناتي المعروضة',
    myBookings: 'إدارة الحجوزات والطلبات',
    favorites: 'المفضلة',
    notifications: 'الإشعارات',
    adminDashboard: 'لوحة تحكم الإدارة',
    login: 'تسجيل الدخول',
    signup: 'إنشاء حساب جديد',
    logout: 'تسجيل الخروج',
    available: 'متاح للإيجار',
    unavailable: 'غير متاح حالياً',
    messageOwner: 'مراسلة المالك',
    reportListing: 'إبلاغ عن الإعلان',
    approve: 'موافقة',
    reject: 'رفض',
    save: 'حفظ',
    cancel: 'إلغاء',
    empty: 'لا توجد بيانات لعرضها حالياً',
    cities: ['طرابلس', 'بنغازي', 'مصراتة', 'الزاوية', 'سبها', 'زليتن', 'الخمس', 'طبرق'],
    categories: [
      { id: 'electronics', label: 'إلكترونيات وكاميرات', icon: '📷' },
      { id: 'tools', label: 'معدات وأدوات', icon: '🛠️' },
      { id: 'events', label: 'مناسبات وخيام', icon: '🎪' },
      { id: 'vehicles', label: 'سيارات ورحلات', icon: '🚙' },
      { id: 'gaming', label: 'ألعاب وترفيه', icon: '🎮' },
      { id: 'home', label: 'أجهزة منزلية', icon: '🏠' },
    ],
  },
  en: {
    dir: 'ltr',
    currency: 'LYD',
    perDay: 'LYD / day',
    perWeek: 'LYD / week',
    home: 'Home',
    search: 'Search',
    add: 'List Item',
    messages: 'Messages',
    profile: 'Profile',
    featured: 'Featured Rentals in Libya',
    allCities: 'All Libyan Cities',
    allCategories: 'All',
    requestBooking: 'Request Rental',
    pendingApproval: 'Pending Owner Approval',
    approved: 'Approved',
    rejected: 'Rejected',
    selfPickup: 'Self-pickup from owner',
    deliveryOption: 'Delivery (Owner decides arrangements later)',
    deliveryNoteHint: 'Note: Delivery arrangements and fees will be agreed directly with the owner after approval.',
    myListings: 'My Rental Listings',
    myBookings: 'Bookings & Requests',
    favorites: 'Favorites',
    notifications: 'Notifications',
    adminDashboard: 'Admin Dashboard',
    login: 'Log In',
    signup: 'Create Account',
    logout: 'Log Out',
    available: 'Available',
    unavailable: 'Unavailable',
    messageOwner: 'Message Owner',
    reportListing: 'Report Listing',
    approve: 'Approve',
    reject: 'Reject',
    save: 'Save',
    cancel: 'Cancel',
    empty: 'No items available right now',
    cities: ['Tripoli', 'Benghazi', 'Misrata', 'Zawiya', 'Sabha', 'Zliten', 'Khoms', 'Tobruk'],
    categories: [
      { id: 'electronics', label: 'Electronics & Cameras', icon: '📷' },
      { id: 'tools', label: 'Tools & Equipment', icon: '🛠️' },
      { id: 'events', label: 'Events & Tents', icon: '🎪' },
      { id: 'vehicles', label: 'Vehicles & Trips', icon: '🚙' },
      { id: 'gaming', label: 'Gaming & Fun', icon: '🎮' },
      { id: 'home', label: 'Home Appliances', icon: '🏠' },
    ],
  },
};

// ============================================================================
// INITIAL REALISTIC LIBYAN SEED DATA
// ============================================================================
const INITIAL_USERS = [
  {
    id: 'u1',
    name: 'أحمد المنصوري',
    email: 'ahmed@popuse.ly',
    phone: '091-2345678',
    city: 'طرابلس',
    role: 'user',
    suspended: false,
    rating: 4.9,
    verified: true,
    walletBalance: 25.00,
  },
  {
    id: 'u2',
    name: 'سارة البرعصي',
    email: 'sara@popuse.ly',
    phone: '092-8765432',
    city: 'بنغازي',
    role: 'user',
    suspended: false,
    rating: 4.8,
    verified: true,
    walletBalance: 40.00,
  },
  {
    id: 'u3',
    name: 'محمود السويحلي',
    email: 'mahmoud@popuse.ly',
    phone: '091-5554433',
    city: 'مصراتة',
    role: 'user',
    suspended: false,
    rating: 4.7,
    verified: true,
    walletBalance: 15.00,
  },
  {
    id: 'admin1',
    name: 'مدير النظام (PopUse)',
    email: 'admin@popuse.ly',
    phone: '091-0000001',
    city: 'طرابلس',
    role: 'admin',
    suspended: false,
    rating: 5.0,
    verified: true,
    walletBalance: 500.00,
  },
];

const INITIAL_LISTINGS = [];
const INITIAL_BOOKINGS = [
  {
    id: 'b1',
    listingId: 'l4',
    renterId: 'u2',
    ownerId: 'u1',
    period: 'daily',
    duration: 2,
    startDate: '2026-12-03',
    basePrice: 90,
    renterFee: 7.2,
    totalPrice: 97.2,
    ownerCommission: 6.3,
    ownerNetPayout: 83.7,
    deliveryMethod: 'self_pickup',
    status: 'pending',
    createdAt: 'منذ 15 دقيقة',
  },
  {
    id: 'b2',
    listingId: 'l1',
    renterId: 'u1',
    ownerId: 'u2',
    period: 'daily',
    duration: 3,
    startDate: '2026-12-05',
    basePrice: 360,
    renterFee: 28.8,
    totalPrice: 388.8,
    ownerCommission: 25.2,
    ownerNetPayout: 334.8,
    deliveryMethod: 'delivery',
    status: 'approved',
    createdAt: 'أمس',
  },
];

const INITIAL_WALLET_TX = [
  {
    id: 'tx1',
    userId: 'u1',
    type: 'credit',
    title: 'رصيد ترحيبي مجاني عند التسجيل',
    amount: 25.00,
    date: '01/12/2026',
  },
  {
    id: 'tx2',
    userId: 'u2',
    type: 'credit',
    title: 'شحن رصيد المحفظة (موبي كاش)',
    amount: 65.20,
    date: '30/11/2026',
  },
  {
    id: 'tx3',
    userId: 'u2',
    type: 'debit',
    title: 'عمولة حجز معتمد: كاميرا احترافية Sony A7 IV',
    amount: -25.20,
    date: '01/12/2026',
  },
];

const INITIAL_MESSAGES = [
  {
    id: 'm1',
    senderId: 'u2',
    receiverId: 'u1',
    listingId: 'l4',
    text: 'السلام عليكم خوي أحمد، هل جهاز البلايستيشن متاح للاستلام اليوم العشية؟',
    time: '09:40 م',
  },
  {
    id: 'm2',
    senderId: 'u1',
    receiverId: 'u2',
    listingId: 'l4',
    text: 'وعليكم السلام أخت سارة، نعم متاح وجاهز بالكامل. تقدرين ترسلي طلب الحجز.',
    time: '09:42 م',
  },
];

const INITIAL_NOTIFICATIONS = [
  {
    id: 'n1',
    userId: 'u1',
    title: 'طلب استئجار جديد',
    body: 'سارة البرعصي طلبت استئجار "جهاز بلايستيشن 5" لمدة يومين (90 د.ل)',
    read: false,
    time: 'منذ 15 دقيقة',
  },
  {
    id: 'n2',
    userId: 'u1',
    title: 'تمت الموافقة على حجزك',
    body: 'وافقت سارة البرعصي على طلب استئجار "كاميرا احترافية Sony A7 IV"',
    read: true,
    time: 'أمس',
  },
];

// ============================================================================
// MAIN POPUSE APPLICATION
// ============================================================================
export default function App() {
  const [lang, setLang] = useState('ar');
  const t = DICT[lang];

  useEffect(() => {
    const checkSupabase = async () => {
      try {
        const { data, error } = await supabase.auth.getSession();
        if (error) {
          console.log('Supabase error:', error.message);
        } else {
          console.log('Supabase connected successfully!', data);
        }
      } catch (err) {
        console.log('Connection failed:', err);
      }
    };

    checkSupabase();
  }, []);

  const [appStage, setAppStage] = useState('splash');
  const [onboardingStep, setOnboardingStep] = useState(0);

  const [users, setUsers] = useState(() => {
    const saved = localStorage.getItem('popuse_users');
    return saved ? JSON.parse(saved) : INITIAL_USERS;
  });
  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem('popuse_current_user');
    return saved ? JSON.parse(saved) : null;
  });
  const [listings, setListings] = useState(() => {
    const saved = localStorage.getItem('popuse_listings');
    return saved ? JSON.parse(saved) : INITIAL_LISTINGS;
  });
  const [bookings, setBookings] = useState(() => {
    const saved = localStorage.getItem('popuse_bookings');
    return saved ? JSON.parse(saved) : INITIAL_BOOKINGS;
  });
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem('popuse_favorites');
    return saved ? JSON.parse(saved) : ['l1', 'l3'];
  });
  const [messages, setMessages] = useState(() => {
    const saved = localStorage.getItem('popuse_messages');
    return saved ? JSON.parse(saved) : INITIAL_MESSAGES;
  });
  const [notifications, setNotifications] = useState(() => {
    const saved = localStorage.getItem('popuse_notifications');
    return saved ? JSON.parse(saved) : INITIAL_NOTIFICATIONS;
  });

  const [supabaseConfig, setSupabaseConfig] = useState(() => {
    const saved = localStorage.getItem('popuse_supabase_cfg');
    return saved ? JSON.parse(saved) : { url: '', anonKey: '', connected: false };
  });

  const [commissionSettings, setCommissionSettings] = useState(() => {
    const saved = localStorage.getItem('popuse_commission_cfg');
    return saved ? JSON.parse(saved) : { renterFeePct: 8, ownerFeePct: 7 };
  });
  const [walletTransactions, setWalletTransactions] = useState(() => {
    const saved = localStorage.getItem('popuse_wallet_tx');
    return saved ? JSON.parse(saved) : INITIAL_WALLET_TX;
  });

  useEffect(() => {
    let isMounted = true;

    async function fetchAjirhaListings() {
      const { data, error } = await supabase
        .from('ajirha')
        .select('*');

      if (error) {
        console.error('خطأ أثناء جلب بيانات ajirha:', error.message);
        return;
      }

      if (isMounted && Array.isArray(data) && data.length > 0) {
        const formattedListings = data.map((item) => {
          const daily = Number(item.price_lyd ?? item.dailyPrice ?? item.pricePerDay) || 0;
          return {
            ...item,
            id: item.id ?? ('sb_' + Math.random().toString(36).slice(2, 8)),
            title: item.title || 'غرض بدون عنوان',
            description: item.description || '',
            city: item.city || 'طرابلس',
            category: item.category || 'electronics',
            dailyPrice: daily,
            weeklyPrice: Number(item.weeklyPrice ?? item.weekly_price) || daily * 6,
            pricePerDay: daily,
            available: item.is_available !== false && item.available !== false,
            ownerId: item.ownerId || item.owner_id || 'u2',
            status: item.status || 'active',
            image:
              item.image ||
              'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=800&q=80',
          };
        });
        setListings(formattedListings);
      }
    }

    fetchAjirhaListings();

    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => { localStorage.setItem('popuse_users', JSON.stringify(users)); }, [users]);
  useEffect(() => { localStorage.setItem('popuse_current_user', JSON.stringify(currentUser)); }, [currentUser]);
  useEffect(() => { localStorage.setItem('popuse_listings', JSON.stringify(listings)); }, [listings]);
  useEffect(() => { localStorage.setItem('popuse_bookings', JSON.stringify(bookings)); }, [bookings]);
  useEffect(() => { localStorage.setItem('popuse_favorites', JSON.stringify(favorites)); }, [favorites]);
  useEffect(() => { localStorage.setItem('popuse_messages', JSON.stringify(messages)); }, [messages]);
  useEffect(() => { localStorage.setItem('popuse_notifications', JSON.stringify(notifications)); }, [notifications]);
  useEffect(() => { localStorage.setItem('popuse_supabase_cfg', JSON.stringify(supabaseConfig)); }, [supabaseConfig]);
  useEffect(() => { localStorage.setItem('popuse_commission_cfg', JSON.stringify(commissionSettings)); }, [commissionSettings]);
  useEffect(() => { localStorage.setItem('popuse_wallet_tx', JSON.stringify(walletTransactions)); }, [walletTransactions]);

  const activeUser = useMemo(() => {
    if (!currentUser) return null;
    return users.find((u) => u.id === currentUser.id) || currentUser;
  }, [users, currentUser]);

  useEffect(() => {
    if (appStage === 'splash') {
      const timer = setTimeout(() => {
        if (currentUser) {
          setAppStage('main');
        } else {
          setAppStage('onboarding');
        }
      }, 1600);
      return () => clearTimeout(timer);
    }
  }, [appStage, currentUser]);

  const [activeTab, setActiveTab] = useState('home');
  const [subScreen, setSubScreen] = useState(null);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCity, setSelectedCity] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [maxPriceFilter, setMaxPriceFilter] = useState(1000);
  const [onlyAvailableFilter, setOnlyAvailableFilter] = useState(false);

  const [toast, setToast] = useState(null);
  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3200);
  };

  const [authMode, setAuthMode] = useState('login');
  const [authForm, setAuthForm] = useState({
    name: '',
    email: '',
    phone: '',
    city: 'طرابلس',
    password: '',
  });

  const [bookingPeriod, setBookingPeriod] = useState('daily');
  const [bookingDuration, setBookingDuration] = useState(1);
  const [bookingStartDate, setBookingStartDate] = useState('2026-12-04');
  const [deliveryMethod, setDeliveryMethod] = useState('self_pickup');
  const [reportModalOpen, setReportModalOpen] = useState(false);
  const [reportReason, setReportReason] = useState('');

  const [itemForm, setItemForm] = useState({
    title: '',
    description: '',
    category: 'electronics',
    city: 'طرابلس',
    dailyPrice: '',
    weeklyPrice: '',
    available: true,
    image: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=800&q=80',
  });

  const [chatInput, setChatInput] = useState('');
  const [topUpModalOpen, setTopUpModalOpen] = useState(false);
  const [topUpAmount, setTopUpAmount] = useState('50');
  const [topUpMethod, setTopUpMethod] = useState('موبي كاش (MobiCash)');
  const [bookingsTab, setBookingsTab] = useState('incoming');
  const [adminTab, setAdminTab] = useState('stats');

  const activeListings = useMemo(() => {
    return listings.filter((item) => item.status !== 'rejected');
  }, [listings]);

  const filteredListings = useMemo(() => {
    return activeListings.filter((item) => {
      const title = (item.title || '').toLowerCase();
      const desc = (item.description || '').toLowerCase();
      const matchesSearch =
        title.includes(searchQuery.toLowerCase()) ||
        desc.includes(searchQuery.toLowerCase());
      const matchesCity = selectedCity === 'all' || item.city === selectedCity;
      const matchesCat = selectedCategory === 'all' || item.category === selectedCategory;
      const matchesPrice = Number(item.dailyPrice ?? item.pricePerDay ?? 0) <= Number(maxPriceFilter);
      const matchesAvail = !onlyAvailableFilter || Boolean(item.available);
      return matchesSearch && matchesCity && matchesCat && matchesPrice && matchesAvail;
    });
  }, [activeListings, searchQuery, selectedCity, selectedCategory, maxPriceFilter, onlyAvailableFilter]);

  const unreadNotifsCount = useMemo(() => {
    if (!currentUser) return 0;
    return notifications.filter((n) => n.userId === currentUser.id && !n.read).length;
  }, [notifications, currentUser]);

  const pendingIncomingCount = useMemo(() => {
    if (!currentUser) return 0;
    return bookings.filter((b) => b.ownerId === currentUser.id && b.status === 'pending').length;
  }, [bookings, currentUser]);

  const handleDemoLogin = (userObj) => {
    if (!userObj) return;
    if (userObj.suspended) {
      showToast('تم إيقاف هذا الحساب من قبل الإدارة', 'error');
      return;
    }
    setCurrentUser(userObj);
    setAppStage('main');
    setActiveTab('home');
    setSubScreen(null);
    showToast(`مرحباً بك، ${userObj.name}`);
  };

  const handleAuthSubmit = (e) => {
    e.preventDefault();
    if (authMode === 'login') {
      const found = users.find((u) => u.email.toLowerCase() === authForm.email.toLowerCase());
      handleDemoLogin(found || users[0]);
    } else {
      if (!authForm.name || !authForm.email || !authForm.phone) {
        showToast('يرجى تعبئة جميع الحقول المطلوبة', 'error');
        return;
      }
      const newUser = {
        id: 'u_' + Date.now(),
        name: authForm.name,
        email: authForm.email,
        phone: authForm.phone,
        city: authForm.city,
        role: 'user',
        suspended: false,
        rating: 5.0,
        verified: true,
        walletBalance: 25.00,
      };
      setUsers([newUser, ...users]);
      setWalletTransactions([
        {
          id: 'tx_' + Date.now(),
          userId: newUser.id,
          type: 'credit',
          title: 'رصيد ترحيبي مجاني عند التسجيل',
          amount: 25.00,
          date: 'الآن',
        },
        ...walletTransactions,
      ]);
      setCurrentUser(newUser);
      setAppStage('main');
      showToast('تم إنشاء حسابك وإضافة 25 د.ل رصيد ترحيبي في محفظتك!');
    }
  };

  const toggleFavorite = (listingId) => {
    setFavorites((prev) => {
      const exists = prev.includes(listingId);
      showToast(exists ? 'تمت الإزالة من المفضلة' : 'تمت الإضافة إلى المفضلة');
      return exists ? prev.filter((id) => id !== listingId) : [...prev, listingId];
    });
  };

  const handleRequestBooking = (item) => {
    if (!activeUser) return;
    if (item.ownerId === activeUser.id) {
      showToast('لا يمكنك استئجار غرضك الخاص', 'error');
      return;
    }
    if (!item.available) {
      showToast('هذا الغرض غير متاح للإيجار حالياً', 'error');
      return;
    }

    const dailyVal = Number(item.dailyPrice ?? item.pricePerDay ?? 0);
    const unitPrice = bookingPeriod === 'daily' ? dailyVal : (Number(item.weeklyPrice) || dailyVal * 6);
    const basePrice = Number((unitPrice * bookingDuration).toFixed(2));
    const renterFee = Number(((basePrice * commissionSettings.renterFeePct) / 100).toFixed(2));
    const totalPrice = Number((basePrice + renterFee).toFixed(2));
    const ownerCommission = Number(((basePrice * commissionSettings.ownerFeePct) / 100).toFixed(2));
    const ownerNetPayout = Number((basePrice - ownerCommission).toFixed(2));

    const newBooking = {
      id: 'b_' + Date.now(),
      listingId: item.id,
      renterId: activeUser.id,
      ownerId: item.ownerId,
      period: bookingPeriod,
      duration: bookingDuration,
      startDate: bookingStartDate,
      basePrice,
      renterFee,
      totalPrice,
      ownerCommission,
      ownerNetPayout,
      deliveryMethod,
      status: 'pending',
      createdAt: 'الآن',
    };

    setBookings([newBooking, ...bookings]);
    setNotifications([
      {
        id: 'n_' + Date.now(),
        userId: item.ownerId,
        title: 'طلب استئجار جديد (بانتظار موافقتك)',
        body: `طلب ${activeUser.name} استئجار "${item.title}" بقيمة ${basePrice} د.ل (صافي ربحك: ${ownerNetPayout} د.ل)`,
        read: false,
        time: 'الآن',
      },
      ...notifications,
    ]);

    showToast('تم إرسال طلب الاستئجار! الحالة: قيد انتظار موافقة المالك');
    setSubScreen({ name: 'bookings' });
    setBookingsTab('outgoing');
  };

  const handleBookingDecision = (bookingId, decision) => {
    const targetBooking = bookings.find((b) => b.id === bookingId);
    if (!targetBooking) return;
    const targetItem = listings.find((l) => l.id === targetBooking.listingId);
    const ownerObj = users.find((u) => u.id === targetBooking.ownerId);

    if (decision === 'approved') {
      const commRequired = Number(targetBooking.ownerCommission || 0);
      const currentBal = Number(ownerObj?.walletBalance || 0);
      if (currentBal < commRequired) {
        showToast(
          `رصيد محفظتك (${currentBal.toFixed(2)} د.ل) غير كافٍ لتغطية عمولة الحجز (${commRequired.toFixed(2)} د.ل). يرجى شحن المحفظة أولاً.`,
          'error'
        );
        setSubScreen({ name: 'wallet' });
        return;
      }

      setUsers((prev) =>
        prev.map((u) =>
          u.id === targetBooking.ownerId
            ? { ...u, walletBalance: Number((u.walletBalance - commRequired).toFixed(2)) }
            : u
        )
      );

      setWalletTransactions([
        {
          id: 'tx_' + Date.now(),
          userId: targetBooking.ownerId,
          type: 'debit',
          title: `عمولة حجز معتمد (${commissionSettings.ownerFeePct}%): ${targetItem?.title || 'غرض'}`,
          amount: -commRequired,
          date: 'الآن',
        },
        ...walletTransactions,
      ]);
    }

    setBookings((prev) =>
      prev.map((b) => (b.id === bookingId ? { ...b, status: decision } : b))
    );

    setNotifications([
      {
        id: 'n_' + Date.now(),
        userId: targetBooking.renterId,
        title: decision === 'approved' ? 'تمت الموافقة على طلبك!' : 'تم رفض طلب الاستئجار',
        body:
          decision === 'approved'
            ? `وافق المالك على طلب استئجار "${targetItem?.title}". تواصل معه لترتيب الاستلام أو التوصيل.`
            : `نعتذر، رفض المالك طلب استئجار "${targetItem?.title}".`,
        read: false,
        time: 'الآن',
      },
      ...notifications,
    ]);

    showToast(
      decision === 'approved'
        ? `تمت الموافقة على الحجز واقتطاع عمولة المنصة (${targetBooking.ownerCommission} د.ل) من محفظتك`
        : 'تم رفض طلب الحجز'
    );
  };

  const handleWalletTopUp = (e) => {
    e.preventDefault();
    const amt = Number(topUpAmount);
    if (!amt || amt <= 0) {
      showToast('يرجى إدخال مبلغ شحن صحيح', 'error');
      return;
    }
    setUsers((prev) =>
      prev.map((u) =>
        u.id === activeUser.id
          ? { ...u, walletBalance: Number((Number(u.walletBalance || 0) + amt).toFixed(2)) }
          : u
      )
    );
    setWalletTransactions([
      {
        id: 'tx_' + Date.now(),
        userId: activeUser.id,
        type: 'credit',
        title: `شحن محفظة PopUse عبر ${topUpMethod}`,
        amount: amt,
        date: 'الآن',
      },
      ...walletTransactions,
    ]);
    setNotifications([
      {
        id: 'n_' + Date.now(),
        userId: activeUser.id,
        title: 'تم شحن محفظتك بنجاح',
        body: `تمت إضافة ${amt} د.ل إلى محفظتك عبر ${topUpMethod}`,
        read: false,
        time: 'الآن',
      },
      ...notifications,
    ]);
    setTopUpModalOpen(false);
    showToast(`تم شحن محفظتك بمبلغ ${amt} د.ل بنجاح!`);
  };

  const handleSaveListing = (e, editId = null) => {
    e.preventDefault();
    if (!itemForm.title || !itemForm.dailyPrice) {
      showToast('يرجى إدخال اسم الغرض والسعر اليومي بالدينار الليبي', 'error');
      return;
    }

    const dailyVal = Number(itemForm.dailyPrice);
    const weeklyVal = itemForm.weeklyPrice ? Number(itemForm.weeklyPrice) : dailyVal * 6;

    if (editId) {
      setListings((prev) =>
        prev.map((item) =>
          item.id === editId
            ? {
                ...item,
                title: itemForm.title,
                description: itemForm.description,
                category: itemForm.category,
                city: itemForm.city,
                dailyPrice: dailyVal,
                weeklyPrice: weeklyVal,
                pricePerDay: dailyVal,
                available: itemForm.available,
                image: itemForm.image,
              }
            : item
        )
      );
      showToast('تم تحديث بيانات الغرض بنجاح');
      setSubScreen({ name: 'myListings' });
    } else {
      const created = {
        id: 'l_' + Date.now(),
        ownerId: currentUser.id,
        title: itemForm.title,
        description: itemForm.description || 'غرض بحالة ممتازة متاح للإيجار عبر PopUse.',
        category: itemForm.category,
        city: itemForm.city,
        dailyPrice: dailyVal,
        weeklyPrice: weeklyVal,
        pricePerDay: dailyVal,
        available: itemForm.available,
        status: 'active',
        image: itemForm.image,
      };
      setListings([created, ...listings]);
      showToast('تم نشر الغرض للإيجار بنجاح!');
      setActiveTab('home');
      setSubScreen(null);
    }
  };

  const handleDeleteListing = (listingId) => {
    setListings((prev) => prev.filter((item) => item.id !== listingId));
    showToast('تم حذف الإعلان نهائياً');
  };

  const handleReportListing = (listingId) => {
    if (!reportReason.trim()) {
      showToast('يرجى كتابة سبب البلاغ', 'error');
      return;
    }
    setListings((prev) =>
      prev.map((item) =>
        item.id === listingId ? { ...item, status: 'reported', reportReason } : item
      )
    );
    setReportModalOpen(false);
    setReportReason('');
    showToast('تم إرسال البلاغ لإدارة PopUse للمراجعة');
  };

  const handleSendMessage = (partnerId, listingId) => {
    if (!chatInput.trim() || !currentUser) return;
    const newMsg = {
      id: 'm_' + Date.now(),
      senderId: currentUser.id,
      receiverId: partnerId,
      listingId: listingId || null,
      text: chatInput.trim(),
      time: new Date().toLocaleTimeString('ar-LY', { hour: '2-digit', minute: '2-digit' }),
    };
    setMessages([...messages, newMsg]);
    setChatInput('');
  };

  if (appStage === 'splash') {
    return (
      <div
        dir={t.dir}
        className="min-h-screen bg-gradient-to-br from-[#16A34A] via-[#15803D] to-[#14532D] flex flex-col items-center justify-center p-6 text-white"
      >
        <div className="animate-bounce mb-4">
          <PopUseLogo size="lg" light />
        </div>
        <p className="text-emerald-100 text-sm font-medium mt-2">
          منصة مشاركة واستئجار الأغراض الأولى في ليبيا
        </p>
        <div className="mt-10 flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-white animate-ping" />
          <span className="text-xs text-emerald-100">جاري التحميل...</span>
        </div>
      </div>
    );
  }

  if (appStage === 'onboarding') {
    const slides = [
      {
        title: 'استأجر أي غرض تحتاجه في ليبيا',
        desc: 'من الكاميرات والمعدات الاحترافية إلى مستلزمات المناسبات والرحلات — استأجرها يومياً أو أسبوعياً بالدينار الليبي.',
        icon: '🛍️',
      },
      {
        title: 'حوّل أغراضك غير المستخدمة إلى دخل',
        desc: 'اعرض أدواتك أو أجهزتك للإيجار في طرابلس وبنغازي ومصراتة وكافة المدن الليبية بكل سهولة.',
        icon: '💸',
      },
      {
        title: 'حجوزات آمنة وموافقة مسبقة من المالك',
        desc: 'كل طلب حجز يمر بموافقة المالك أولاً، مع خيار الاستلام الشخصي أو التوصيل وتواصل مباشر داخل التطبيق.',
        icon: '🛡️',
      },
    ];
    const currentSlide = slides[onboardingStep];

    return (
      <div dir={t.dir} className="min-h-screen bg-slate-50 flex justify-center">
        <div className="w-full max-w-md bg-white min-h-screen flex flex-col justify-between p-6 shadow-xl">
          <div className="flex items-center justify-between">
            <PopUseLogo size="sm" />
            <button
              onClick={() => setAppStage('auth')}
              className="text-sm font-semibold text-slate-500 hover:text-[#16A34A] px-3 py-1.5"
            >
              تخطي
            </button>
          </div>

          <div className="text-center px-4 my-auto">
            <div className="w-32 h-32 mx-auto rounded-3xl bg-[#DCFCE7] flex items-center justify-center text-6xl mb-8 shadow-inner">
              {currentSlide.icon}
            </div>
            <h1 className="text-2xl font-extrabold text-slate-900 mb-3 leading-snug">
              {currentSlide.title}
            </h1>
            <p className="text-slate-600 text-sm leading-relaxed">{currentSlide.desc}</p>
          </div>

          <div>
            <div className="flex justify-center gap-2 mb-6">
              {slides.map((_, idx) => (
                <div
                  key={idx}
                  className={`h-2 rounded-full transition-all ${
                    idx === onboardingStep ? 'w-8 bg-[#16A34A]' : 'w-2 bg-slate-200'
                  }`}
                />
              ))}
            </div>

            {onboardingStep < slides.length - 1 ? (
              <button
                onClick={() => setOnboardingStep(onboardingStep + 1)}
                className="w-full py-3.5 rounded-2xl bg-[#16A34A] hover:bg-[#15803D] text-white font-bold shadow-lg shadow-emerald-600/20 transition"
              >
                التالي
              </button>
            ) : (
              <button
                onClick={() => setAppStage('auth')}
                className="w-full py-3.5 rounded-2xl bg-[#16A34A] hover:bg-[#15803D] text-white font-bold shadow-lg shadow-emerald-600/20 transition"
              >
                ابدأ الآن مع PopUse
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (appStage === 'auth' || !currentUser) {
    return (
      <div dir={t.dir} className="min-h-screen bg-slate-100 flex justify-center">
        <div className="w-full max-w-md bg-white min-h-screen flex flex-col justify-between p-6 shadow-xl overflow-y-auto">
          <div>
            <div className="flex justify-between items-center mb-6">
              <PopUseLogo size="md" showTagline />
              <button
                onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')}
                className="text-xs font-bold px-3 py-1.5 rounded-xl bg-slate-100 text-slate-700"
              >
                {lang === 'ar' ? 'English' : 'عربي'}
              </button>
            </div>

            <div className="bg-[#DCFCE7]/60 border border-[#16A34A]/30 rounded-2xl p-4 mb-6">
              <p className="text-xs font-bold text-[#15803D] mb-2.5 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4" />
                دخول سريع للتجربة الفورية (بيانات حية):
              </p>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => handleDemoLogin(users[0])}
                  className="py-2.5 px-3 rounded-xl bg-[#16A34A] text-white text-xs font-bold hover:bg-[#15803D] transition shadow-sm"
                >
                  👤 دخول كمستخدم (أحمد)
                </button>
                <button
                  type="button"
                  onClick={() => handleDemoLogin(users.find((u) => u.role === 'admin'))}
                  className="py-2.5 px-3 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 transition shadow-sm"
                >
                  🛡️ دخول كمدير (Admin)
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 bg-slate-100 p-1 rounded-xl mb-5">
              <button
                type="button"
                onClick={() => setAuthMode('login')}
                className={`py-2 text-sm font-bold rounded-lg transition ${
                  authMode === 'login' ? 'bg-white text-[#16A34A] shadow-sm' : 'text-slate-500'
                }`}
              >
                {t.login}
              </button>
              <button
                type="button"
                onClick={() => setAuthMode('signup')}
                className={`py-2 text-sm font-bold rounded-lg transition ${
                  authMode === 'signup' ? 'bg-white text-[#16A34A] shadow-sm' : 'text-slate-500'
                }`}
              >
                {t.signup}
              </button>
            </div>

            <form onSubmit={handleAuthSubmit} className="space-y-3.5">
              {authMode === 'signup' && (
                <>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">الاسم الكامل</label>
                    <input
                      type="text"
                      required
                      placeholder="مثال: محمد العريبي"
                      value={authForm.name}
                      onChange={(e) => setAuthForm({ ...authForm, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-[#16A34A] outline-none text-sm"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2.5">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">رقم الهاتف الليبي</label>
                      <input
                        type="tel"
                        required
                        placeholder="091-XXXXXXX"
                        value={authForm.phone}
                        onChange={(e) => setAuthForm({ ...authForm, phone: e.target.value })}
                        className="w-full px-3 py-3 rounded-xl border border-slate-200 focus:border-[#16A34A] outline-none text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">المدينة</label>
                      <select
                        value={authForm.city}
                        onChange={(e) => setAuthForm({ ...authForm, city: e.target.value })}
                        className="w-full px-3 py-3 rounded-xl border border-slate-200 focus:border-[#16A34A] outline-none text-sm bg-white"
                      >
                        {t.cities.map((c) => (
                          <option key={c} value={c}>{c}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                </>
              )}

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">البريد الإلكتروني</label>
                <input
                  type="email"
                  required
                  placeholder="name@example.ly"
                  value={authForm.email}
                  onChange={(e) => setAuthForm({ ...authForm, email: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-[#16A34A] outline-none text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">كلمة المرور</label>
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  value={authForm.password}
                  onChange={(e) => setAuthForm({ ...authForm, password: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-[#16A34A] outline-none text-sm"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-2xl bg-[#16A34A] hover:bg-[#15803D] text-white font-bold shadow-lg shadow-emerald-600/20 transition mt-2"
              >
                {authMode === 'login' ? t.login : t.signup}
              </button>
            </form>
          </div>

          <p className="text-center text-xs text-slate-400 mt-6">
            PopUse Libya © 2026 • جميع الأسعار بالدينار الليبي (LYD)
          </p>
        </div>
      </div>
    );
  }

  const renderSubScreen = () => {
    if (!subScreen) return null;

    if (subScreen.name === 'itemDetails') {
      const item = listings.find((l) => l.id === subScreen.itemId);
      if (!item) return null;
      const owner = users.find((u) => u.id === item.ownerId) || users[0];
      const isFav = favorites.includes(item.id);
      const dailyVal = Number(item.dailyPrice ?? item.pricePerDay ?? 0);
      const weeklyVal = Number(item.weeklyPrice) || dailyVal * 6;
      const unitPrice = bookingPeriod === 'daily' ? dailyVal : weeklyVal;
      const baseRentEstimate = Number((unitPrice * bookingDuration).toFixed(2));
      const renterFeeEstimate = Number(((baseRentEstimate * commissionSettings.renterFeePct) / 100).toFixed(2));
      const totalEstimate = Number((baseRentEstimate + renterFeeEstimate).toFixed(2));

      return (
        <div className="pb-24 bg-slate-50 min-h-screen">
          <div className="sticky top-0 z-20 bg-white/90 backdrop-blur-md px-4 py-3 flex items-center justify-between border-b border-slate-100">
            <button
              onClick={() => setSubScreen(null)}
              className="p-2 rounded-xl bg-slate-100 text-slate-700 hover:bg-slate-200"
            >
              {lang === 'ar' ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
            </button>
            <span className="font-bold text-sm text-slate-800 truncate max-w-[200px]">{item.title}</span>
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => toggleFavorite(item.id)}
                className={`p-2 rounded-xl border ${
                  isFav ? 'bg-red-50 border-red-200 text-red-500' : 'bg-white border-slate-200 text-slate-500'
                }`}
              >
                <Heart className={`w-5 h-5 ${isFav ? 'fill-red-500' : ''}`} />
              </button>
              <button
                onClick={() => setReportModalOpen(true)}
                title={t.reportListing}
                className="p-2 rounded-xl bg-slate-100 text-slate-500 hover:text-red-600"
              >
                <Flag className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="relative h-64 bg-slate-200">
            <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
            <span
              className={`absolute bottom-3 right-3 px-3 py-1 rounded-full text-xs font-bold shadow ${
                item.available ? 'bg-[#16A34A] text-white' : 'bg-red-500 text-white'
              }`}
            >
              {item.available ? t.available : t.unavailable}
            </span>
          </div>

          <div className="p-4 space-y-4">
            <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
              <div className="flex items-center gap-2 text-xs text-[#16A34A] font-bold mb-1">
                <MapPin className="w-3.5 h-3.5" />
                <span>{item.city}</span>
              </div>
              <h1 className="text-lg font-extrabold text-slate-900 mb-3">{item.title}</h1>

              <div className="grid grid-cols-2 gap-3 p-3 rounded-xl bg-[#DCFCE7]/50 border border-[#16A34A]/20">
                <div>
                  <span className="text-xs text-slate-500 block">الإيجار اليومي</span>
                  <span className="text-lg font-black text-[#15803D]">
                    {dailyVal} {t.currency}
                  </span>
                </div>
                <div className="border-r border-[#16A34A]/20 pr-3">
                  <span className="text-xs text-slate-500 block">الإيجار الأسبوعي</span>
                  <span className="text-lg font-black text-slate-800">
                    {weeklyVal} {t.currency}
                  </span>
                </div>
              </div>

              <p className="text-sm text-slate-600 leading-relaxed mt-3">{item.description}</p>
            </div>

            <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-[#DCFCE7] text-[#15803D] font-black flex items-center justify-center text-lg">
                  {owner.name.charAt(0)}
                </div>
                <div>
                  <div className="flex items-center gap-1">
                    <span className="font-bold text-sm text-slate-900">{owner.name}</span>
                    {owner.verified && <ShieldCheck className="w-4 h-4 text-[#16A34A]" />}
                  </div>
                  <div className="text-xs text-slate-500 flex items-center gap-2 mt-0.5">
                    <span>{owner.city}</span>
                    <span>•</span>
                    <span className="flex items-center gap-0.5 text-amber-500 font-bold">
                      <Star className="w-3.5 h-3.5 fill-amber-400" /> {owner.rating}
                    </span>
                  </div>
                </div>
              </div>

              {owner.id !== currentUser.id && (
                <button
                  onClick={() => setSubScreen({ name: 'chat', partnerId: owner.id, listingId: item.id })}
                  className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-[#DCFCE7] text-slate-800 hover:text-[#15803D] text-xs font-bold flex items-center gap-1.5 transition"
                >
                  <MessageCircle className="w-4 h-4" />
                  {t.messageOwner}
                </button>
              )}
            </div>

            {item.ownerId !== currentUser.id && (
              <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 space-y-4">
                <h2 className="font-extrabold text-slate-900 text-base flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-[#16A34A]" />
                  حجز واستئجار الغرض
                </h2>

                <div>
                  <label className="text-xs font-bold text-slate-600 block mb-1.5">نظام الإيجار</label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setBookingPeriod('daily')}
                      className={`py-2.5 rounded-xl text-xs font-bold border transition ${
                        bookingPeriod === 'daily'
                          ? 'bg-[#DCFCE7] border-[#16A34A] text-[#15803D]'
                          : 'border-slate-200 text-slate-600'
                      }`}
                    >
                      يومي ({dailyVal} {t.currency})
                    </button>
                    <button
                      type="button"
                      onClick={() => setBookingPeriod('weekly')}
                      className={`py-2.5 rounded-xl text-xs font-bold border transition ${
                        bookingPeriod === 'weekly'
                          ? 'bg-[#DCFCE7] border-[#16A34A] text-[#15803D]'
                          : 'border-slate-200 text-slate-600'
                      }`}
                    >
                      أسبوعي ({weeklyVal} {t.currency})
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-bold text-slate-600 block mb-1">
                      المدة ({bookingPeriod === 'daily' ? 'عدد الأيام' : 'عدد الأسابيع'})
                    </label>
                    <div className="flex items-center border border-slate-200 rounded-xl overflow-hidden">
                      <button
                        type="button"
                        onClick={() => setBookingDuration(Math.max(1, bookingDuration - 1))}
                        className="px-3 py-2 bg-slate-100 font-bold"
                      >
                        -
                      </button>
                      <span className="flex-1 text-center font-bold text-sm">{bookingDuration}</span>
                      <button
                        type="button"
                        onClick={() => setBookingDuration(bookingDuration + 1)}
                        className="px-3 py-2 bg-slate-100 font-bold"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-slate-600 block mb-1">تاريخ البداية</label>
                    <input
                      type="date"
                      value={bookingStartDate}
                      onChange={(e) => setBookingStartDate(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-600 block mb-1.5">طريقة الاستلام والتوصيل</label>
                  <div className="space-y-2">
                    <button
                      type="button"
                      onClick={() => setDeliveryMethod('self_pickup')}
                      className={`w-full p-3 rounded-xl border text-right flex items-center gap-3 transition ${
                        deliveryMethod === 'self_pickup'
                          ? 'bg-[#DCFCE7]/60 border-[#16A34A] text-slate-900'
                          : 'border-slate-200 text-slate-600'
                      }`}
                    >
                      <Store className="w-5 h-5 text-[#16A34A] shrink-0" />
                      <div className="text-xs font-bold">{t.selfPickup}</div>
                    </button>

                    <button
                      type="button"
                      onClick={() => setDeliveryMethod('delivery')}
                      className={`w-full p-3 rounded-xl border text-right flex items-start gap-3 transition ${
                        deliveryMethod === 'delivery'
                          ? 'bg-[#DCFCE7]/60 border-[#16A34A] text-slate-900'
                          : 'border-slate-200 text-slate-600'
                      }`}
                    >
                      <Truck className="w-5 h-5 text-[#16A34A] shrink-0 mt-0.5" />
                      <div>
                        <div className="text-xs font-bold">{t.deliveryOption}</div>
                        <p className="text-[11px] text-slate-500 mt-0.5">{t.deliveryNoteHint}</p>
                      </div>
                    </button>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100 space-y-2">
                  <div className="bg-slate-50 p-3 rounded-xl space-y-1.5 text-xs">
                    <div className="flex justify-between text-slate-600">
                      <span>قيمة الإيجار الأساسية ({bookingDuration} {bookingPeriod === 'daily' ? 'أيام' : 'أسابيع'})</span>
                      <span className="font-bold">{baseRentEstimate} {t.currency}</span>
                    </div>
                    <div className="flex justify-between text-slate-600">
                      <span>رسوم خدمة منصة PopUse ({commissionSettings.renterFeePct}%)</span>
                      <span className="font-bold text-[#16A34A]">+ {renterFeeEstimate} {t.currency}</span>
                    </div>
                    <div className="flex justify-between text-slate-900 font-black text-sm pt-1.5 border-t border-slate-200">
                      <span>الإجمالي المستحق للدفع</span>
                      <span className="text-[#16A34A]">{totalEstimate} {t.currency}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    <div>
                      <span className="text-[11px] text-slate-500 block">الإجمالي شامل الرسوم</span>
                      <span className="text-xl font-black text-[#16A34A]">
                        {totalEstimate} {t.currency}
                      </span>
                    </div>
                    <button
                      type="button"
                      disabled={!item.available}
                      onClick={() => handleRequestBooking(item)}
                      className="px-6 py-3.5 rounded-2xl bg-[#16A34A] hover:bg-[#15803D] disabled:bg-slate-300 text-white font-bold text-sm shadow-lg shadow-emerald-600/20 transition"
                    >
                      {t.requestBooking}
                    </button>
                  </div>
                </div>

                <p className="text-[11px] text-center text-slate-400">
                  * لن يتم تأكيد الحجز تلقائياً؛ يبقى الطلب معلقاً حتى يوافق عليه المالك.
                </p>
              </div>
            )}
          </div>

          {reportModalOpen && (
            <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
              <div className="bg-white rounded-2xl w-full max-w-sm p-5 space-y-4">
                <h3 className="font-bold text-slate-900 flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-red-500" />
                  الإبلاغ عن هذا الإعلان
                </h3>
                <textarea
                  rows={3}
                  placeholder="اكتب سبب البلاغ لإدارة PopUse..."
                  value={reportReason}
                  onChange={(e) => setReportReason(e.target.value)}
                  className="w-full p-3 rounded-xl border border-slate-200 text-sm outline-none focus:border-red-500"
                />
                <div className="flex gap-2">
                  <button
                    onClick={() => handleReportListing(item.id)}
                    className="flex-1 py-2.5 rounded-xl bg-red-600 text-white font-bold text-xs"
                  >
                    إرسال البلاغ
                  </button>
                  <button
                    onClick={() => setReportModalOpen(false)}
                    className="flex-1 py-2.5 rounded-xl bg-slate-100 text-slate-700 font-bold text-xs"
                  >
                    إلغاء
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      );
    }

    if (subScreen.name === 'bookings') {
      const incoming = bookings.filter((b) => b.ownerId === currentUser.id);
      const outgoing = bookings.filter((b) => b.renterId === currentUser.id);
      const list = bookingsTab === 'incoming' ? incoming : outgoing;

      return (
        <div className="pb-24 bg-slate-50 min-h-screen">
          <div className="bg-white px-4 py-3.5 border-b border-slate-100 flex items-center gap-3 sticky top-0 z-10">
            <button onClick={() => setSubScreen(null)} className="p-2 rounded-xl bg-slate-100">
              {lang === 'ar' ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
            </button>
            <h1 className="font-extrabold text-base text-slate-900">{t.myBookings}</h1>
          </div>

          <div className="p-4">
            <div className="grid grid-cols-2 bg-slate-200/70 p-1 rounded-xl mb-4">
              <button
                onClick={() => setBookingsTab('incoming')}
                className={`py-2.5 rounded-lg text-xs font-bold transition ${
                  bookingsTab === 'incoming' ? 'bg-white text-[#16A34A] shadow-sm' : 'text-slate-600'
                }`}
              >
                طلبات واردة لأغراضي ({incoming.length})
              </button>
              <button
                onClick={() => setBookingsTab('outgoing')}
                className={`py-2.5 rounded-lg text-xs font-bold transition ${
                  bookingsTab === 'outgoing' ? 'bg-white text-[#16A34A] shadow-sm' : 'text-slate-600'
                }`}
              >
                طلبات الاستئجار الخاصة بي ({outgoing.length})
              </button>
            </div>

            {list.length === 0 ? (
              <div className="text-center py-16 bg-white rounded-2xl border border-slate-100">
                <Calendar className="w-12 h-12 text-slate-300 mx-auto mb-2" />
                <p className="text-sm text-slate-500">{t.empty}</p>
              </div>
            ) : (
              <div className="space-y-3">
                {list.map((b) => {
                  const item = listings.find((l) => l.id === b.listingId);
                  const otherUser = users.find(
                    (u) => u.id === (bookingsTab === 'incoming' ? b.renterId : b.ownerId)
                  );
                  return (
                    <div key={b.id} className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 space-y-3">
                      <div className="flex justify-between items-start gap-2">
                        <div>
                          <span className="text-[11px] text-slate-400">{b.createdAt}</span>
                          <h3 className="font-bold text-sm text-slate-900">{item?.title || 'غرض مؤجر'}</h3>
                          <p className="text-xs text-slate-500 mt-0.5">
                            {bookingsTab === 'incoming' ? 'المستأجر:' : 'المالك:'}{' '}
                            <span className="font-semibold text-slate-700">{otherUser?.name}</span>
                          </p>
                        </div>

                        <span
                          className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${
                            b.status === 'pending'
                              ? 'bg-amber-100 text-amber-800'
                              : b.status === 'approved'
                              ? 'bg-[#DCFCE7] text-[#15803D]'
                              : 'bg-red-100 text-red-700'
                          }`}
                        >
                          {b.status === 'pending'
                            ? t.pendingApproval
                            : b.status === 'approved'
                            ? t.approved
                            : t.rejected}
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-2 bg-slate-50 p-2.5 rounded-xl text-xs">
                        <div>
                          <span className="text-slate-400 block">المدة والتاريخ</span>
                          <span className="font-bold text-slate-800">
                            {b.duration} {b.period === 'daily' ? 'أيام' : 'أسابيع'} • {b.startDate}
                          </span>
                        </div>
                        <div>
                          <span className="text-slate-400 block">
                            {bookingsTab === 'incoming' ? 'صافي ربحك (بعد العمولة)' : 'الإجمالي شامل الرسوم'}
                          </span>
                          <span className="font-black text-[#16A34A]">
                            {bookingsTab === 'incoming'
                              ? `${b.ownerNetPayout ?? b.totalPrice} ${t.currency}`
                              : `${b.totalPrice} ${t.currency}`}
                          </span>
                        </div>
                        <div className="col-span-2 pt-1 border-t border-slate-200/70 flex justify-between text-[11px] text-slate-500">
                          {bookingsTab === 'incoming' ? (
                            <>
                              <span>قيمة الإيجار: {b.basePrice ?? b.totalPrice} د.ل</span>
                              <span className="text-amber-700 font-bold">
                                عمولة المنصة: -{b.ownerCommission ?? 0} د.ل
                              </span>
                            </>
                          ) : (
                            <>
                              <span>الإيجار: {b.basePrice ?? b.totalPrice} د.ل</span>
                              <span>رسوم الخدمة: +{b.renterFee ?? 0} د.ل</span>
                            </>
                          )}
                        </div>
                        <div className="col-span-2 pt-1 border-t border-slate-200/70">
                          <span className="text-slate-500">الاستلام: </span>
                          <span className="font-bold text-slate-800">
                            {b.deliveryMethod === 'self_pickup' ? t.selfPickup : t.deliveryOption}
                          </span>
                        </div>
                      </div>

                      {bookingsTab === 'incoming' && b.status === 'pending' && (
                        <div className="grid grid-cols-2 gap-2 pt-1">
                          <button
                            onClick={() => handleBookingDecision(b.id, 'approved')}
                            className="py-2.5 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white font-bold text-xs flex items-center justify-center gap-1"
                          >
                            <Check className="w-4 h-4" /> {t.approve}
                          </button>
                          <button
                            onClick={() => handleBookingDecision(b.id, 'rejected')}
                            className="py-2.5 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 font-bold text-xs flex items-center justify-center gap-1"
                          >
                            <X className="w-4 h-4" /> {t.reject}
                          </button>
                        </div>
                      )}

                      {otherUser && (
                        <button
                          onClick={() =>
                            setSubScreen({ name: 'chat', partnerId: otherUser.id, listingId: item?.id })
                          }
                          className="w-full py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50 flex items-center justify-center gap-1.5"
                        >
                          <MessageCircle className="w-3.5 h-3.5 text-[#16A34A]" />
                          مراسلة {otherUser.name}
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      );
    }

    if (subScreen.name === 'favorites') {
      const favItems = listings.filter((l) => favorites.includes(l.id));
      return (
        <div className="pb-24 bg-slate-50 min-h-screen">
          <div className="bg-white px-4 py-3.5 border-b border-slate-100 flex items-center gap-3 sticky top-0 z-10">
            <button onClick={() => setSubScreen(null)} className="p-2 rounded-xl bg-slate-100">
              {lang === 'ar' ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
            </button>
            <h1 className="font-extrabold text-base text-slate-900">{t.favorites}</h1>
          </div>

          <div className="p-4 space-y-3">
            {favItems.length === 0 ? (
              <div className="text-center py-16 bg-white rounded-2xl">
                <Heart className="w-12 h-12 text-slate-300 mx-auto mb-2" />
                <p className="text-sm text-slate-500">لا توجد أغراض في المفضلة بعد</p>
              </div>
            ) : (
              favItems.map((item) => {
                const dailyVal = Number(item.dailyPrice ?? item.pricePerDay ?? 0);
                return (
                  <div
                    key={item.id}
                    onClick={() => setSubScreen({ name: 'itemDetails', itemId: item.id })}
                    className="bg-white p-3 rounded-2xl shadow-sm border border-slate-100 flex gap-3 cursor-pointer"
                  >
                    <img src={item.image} alt={item.title} className="w-20 h-20 rounded-xl object-cover shrink-0" />
                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-sm text-slate-900 truncate">{item.title}</h3>
                      <p className="text-xs text-slate-500 mt-0.5">{item.city}</p>
                      <p className="text-sm font-black text-[#16A34A] mt-2">
                        {dailyVal} {t.perDay}
                      </p>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleFavorite(item.id);
                      }}
                      className="p-2 text-red-500 self-start"
                    >
                      <Heart className="w-5 h-5 fill-red-500" />
                    </button>
                  </div>
                );
              })
            )}
          </div>
        </div>
      );
    }

    if (subScreen.name === 'notifications') {
      const userNotifs = notifications.filter((n) => n.userId === currentUser.id);
      return (
        <div className="pb-24 bg-slate-50 min-h-screen">
          <div className="bg-white px-4 py-3.5 border-b border-slate-100 flex items-center justify-between sticky top-0 z-10">
            <div className="flex items-center gap-3">
              <button onClick={() => setSubScreen(null)} className="p-2 rounded-xl bg-slate-100">
                {lang === 'ar' ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
              </button>
              <h1 className="font-extrabold text-base text-slate-900">{t.notifications}</h1>
            </div>
            <button
              onClick={() =>
                setNotifications((prev) =>
                  prev.map((n) => (n.userId === currentUser.id ? { ...n, read: true } : n))
                )
              }
              className="text-xs font-bold text-[#16A34A]"
            >
              تحديد الكل كمقروء
            </button>
          </div>

          <div className="p-4 space-y-2.5">
            {userNotifs.length === 0 ? (
              <div className="text-center py-16 bg-white rounded-2xl">
                <Bell className="w-12 h-12 text-slate-300 mx-auto mb-2" />
                <p className="text-sm text-slate-500">لا توجد إشعارات حالياً</p>
              </div>
            ) : (
              userNotifs.map((n) => (
                <div
                  key={n.id}
                  onClick={() =>
                    setNotifications((prev) =>
                      prev.map((item) => (item.id === n.id ? { ...item, read: true } : item))
                    )
                  }
                  className={`p-4 rounded-2xl border transition cursor-pointer ${
                    n.read ? 'bg-white border-slate-100' : 'bg-[#DCFCE7]/40 border-[#16A34A]/30'
                  }`}
                >
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-bold text-xs text-slate-900">{n.title}</span>
                    <span className="text-[10px] text-slate-400">{n.time}</span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">{n.body}</p>
                </div>
              ))
            )}
          </div>
        </div>
      );
    }

    if (subScreen.name === 'myListings') {
      const mine = listings.filter((l) => l.ownerId === currentUser.id);
      return (
        <div className="pb-24 bg-slate-50 min-h-screen">
          <div className="bg-white px-4 py-3.5 border-b border-slate-100 flex items-center justify-between sticky top-0 z-10">
            <div className="flex items-center gap-3">
              <button onClick={() => setSubScreen(null)} className="p-2 rounded-xl bg-slate-100">
                {lang === 'ar' ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
              </button>
              <h1 className="font-extrabold text-base text-slate-900">{t.myListings}</h1>
            </div>
            <button
              onClick={() => {
                setSubScreen(null);
                setActiveTab('add');
              }}
              className="text-xs font-bold px-3 py-1.5 rounded-xl bg-[#16A34A] text-white"
            >
              + إضافة
            </button>
          </div>

          <div className="p-4 space-y-3">
            {mine.length === 0 ? (
              <div className="text-center py-16 bg-white rounded-2xl">
                <Package className="w-12 h-12 text-slate-300 mx-auto mb-2" />
                <p className="text-sm text-slate-500">لم تقم بعرض أي أغراض للإيجار بعد</p>
              </div>
            ) : (
              mine.map((item) => {
                const dailyVal = Number(item.dailyPrice ?? item.pricePerDay ?? 0);
                return (
                  <div key={item.id} className="bg-white p-3.5 rounded-2xl shadow-sm border border-slate-100 space-y-3">
                    <div className="flex gap-3">
                      <img src={item.image} alt={item.title} className="w-20 h-20 rounded-xl object-cover" />
                      <div className="flex-1 min-w-0">
                        <h3 className="font-bold text-sm text-slate-900 truncate">{item.title}</h3>
                        <p className="text-xs text-slate-500">{item.city}</p>
                        <p className="text-sm font-black text-[#16A34A] mt-1">
                          {dailyVal} {t.perDay}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 pt-2 border-t border-slate-100">
                      <button
                        onClick={() =>
                          setListings((prev) =>
                            prev.map((l) => (l.id === item.id ? { ...l, available: !l.available } : l))
                          )
                        }
                        className={`flex-1 py-2 rounded-xl text-xs font-bold ${
                          item.available ? 'bg-[#DCFCE7] text-[#15803D]' : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {item.available ? 'متاح ✓' : 'موقوف مؤقتاً'}
                      </button>
                      <button
                        onClick={() => {
                          setItemForm({
                            title: item.title,
                            description: item.description,
                            category: item.category,
                            city: item.city,
                            dailyPrice: String(dailyVal),
                            weeklyPrice: String(item.weeklyPrice || ''),
                            available: item.available,
                            image: item.image,
                          });
                          setSubScreen({ name: 'editItem', itemId: item.id });
                        }}
                        className="p-2 rounded-xl bg-slate-100 text-slate-700 hover:bg-slate-200"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteListing(item.id)}
                        className="p-2 rounded-xl bg-red-50 text-red-600 hover:bg-red-100"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      );
    }

    if (subScreen.name === 'editItem') {
      return (
        <div className="pb-24 bg-slate-50 min-h-screen">
          <div className="bg-white px-4 py-3.5 border-b border-slate-100 flex items-center gap-3">
            <button onClick={() => setSubScreen({ name: 'myListings' })} className="p-2 rounded-xl bg-slate-100">
              {lang === 'ar' ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
            </button>
            <h1 className="font-extrabold text-base text-slate-900">تعديل الإعلان</h1>
          </div>

          <form onSubmit={(e) => handleSaveListing(e, subScreen.itemId)} className="p-4 space-y-3.5">
            <div className="bg-white p-4 rounded-2xl space-y-3 border border-slate-100">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">اسم الغرض</label>
                <input
                  type="text"
                  required
                  value={itemForm.title}
                  onChange={(e) => setItemForm({ ...itemForm, title: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">الوصف والمواصفات</label>
                <textarea
                  rows={3}
                  value={itemForm.description}
                  onChange={(e) => setItemForm({ ...itemForm, description: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">السعر اليومي (د.ل)</label>
                  <input
                    type="number"
                    required
                    value={itemForm.dailyPrice}
                    onChange={(e) => setItemForm({ ...itemForm, dailyPrice: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">السعر الأسبوعي (د.ل)</label>
                  <input
                    type="number"
                    value={itemForm.weeklyPrice}
                    onChange={(e) => setItemForm({ ...itemForm, weeklyPrice: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
              </div>
              <button
                type="submit"
                className="w-full py-3.5 rounded-2xl bg-[#16A34A] text-white font-bold text-sm shadow"
              >
                حفظ التعديلات
              </button>
            </div>
          </form>
        </div>
      );
    }

    if (subScreen.name === 'chat') {
      const partner = users.find((u) => u.id === subScreen.partnerId) || users[0];
      const relatedItem = listings.find((l) => l.id === subScreen.listingId);
      const thread = messages.filter(
        (m) =>
          (m.senderId === currentUser.id && m.receiverId === partner.id) ||
          (m.senderId === partner.id && m.receiverId === currentUser.id)
      );

      return (
        <div className="flex flex-col h-screen bg-slate-50">
          <div className="bg-white px-4 py-3 border-b border-slate-100 flex items-center gap-3">
            <button onClick={() => setSubScreen(null)} className="p-2 rounded-xl bg-slate-100">
              {lang === 'ar' ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
            </button>
            <div className="w-9 h-9 rounded-full bg-[#DCFCE7] text-[#15803D] font-bold flex items-center justify-center">
              {partner.name.charAt(0)}
            </div>
            <div>
              <h2 className="font-bold text-sm text-slate-900">{partner.name}</h2>
              <p className="text-[11px] text-slate-500">{partner.city}</p>
            </div>
          </div>

          {relatedItem && (
            <div className="bg-[#DCFCE7]/50 px-4 py-2 border-b border-[#16A34A]/20 flex items-center justify-between text-xs">
              <span className="font-bold text-[#15803D] truncate">بخصوص: {relatedItem.title}</span>
              <span className="font-black text-slate-800">
                {Number(relatedItem.dailyPrice ?? relatedItem.pricePerDay ?? 0)} د.ل/يوم
              </span>
            </div>
          )}

          <div className="flex-1 overflow-y-auto p-4 space-y-2.5">
            {thread.length === 0 ? (
              <p className="text-center text-xs text-slate-400 my-10">
                ابدأ المحادثة الخاصة للاتفاق على تفاصيل الاستلام أو التوصيل
              </p>
            ) : (
              thread.map((m) => {
                const isMe = m.senderId === currentUser.id;
                return (
                  <div key={m.id} className={`flex ${isMe ? 'justify-start' : 'justify-end'}`}>
                    <div
                      className={`max-w-[80%] px-4 py-2.5 rounded-2xl text-xs leading-relaxed ${
                        isMe
                          ? 'bg-[#16A34A] text-white rounded-br-sm'
                          : 'bg-white text-slate-800 border border-slate-200 rounded-bl-sm'
                      }`}
                    >
                      <p>{m.text}</p>
                      <span className={`block text-[9px] mt-1 ${isMe ? 'text-emerald-100' : 'text-slate-400'}`}>
                        {m.time}
                      </span>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          <div className="p-3 bg-white border-t border-slate-200 flex items-center gap-2">
            <input
              type="text"
              placeholder="اكتب رسالتك الخاصة هنا..."
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendMessage(partner.id, relatedItem?.id)}
              className="flex-1 px-4 py-2.5 rounded-xl bg-slate-100 text-sm outline-none"
            />
            <button
              onClick={() => handleSendMessage(partner.id, relatedItem?.id)}
              className="p-3 rounded-xl bg-[#16A34A] text-white hover:bg-[#15803D]"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      );
    }

    if (subScreen.name === 'admin') {
      if (activeUser.role !== 'admin') {
        return (
          <div className="p-8 text-center">
            <ShieldCheck className="w-12 h-12 text-red-500 mx-auto mb-2" />
            <p className="font-bold text-red-600">غير مصرح لك بالوصول إلى لوحة الإدارة</p>
          </div>
        );
      }

      const approvedBookings = bookings.filter((b) => b.status === 'approved');
      const totalVolumeLyd = approvedBookings.reduce((acc, b) => acc + Number(b.basePrice || b.totalPrice || 0), 0);
      const totalCommissionProfitLyd = approvedBookings.reduce(
        (acc, b) => acc + Number(b.renterFee || 0) + Number(b.ownerCommission || 0),
        0
      );
      const reportedListings = listings.filter((l) => l.status === 'reported');

      return (
        <div className="pb-24 bg-slate-50 min-h-screen">
          <div className="bg-slate-900 text-white px-4 py-4 flex items-center justify-between sticky top-0 z-10">
            <div className="flex items-center gap-3">
              <button onClick={() => setSubScreen(null)} className="p-2 rounded-xl bg-white/10">
                {lang === 'ar' ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
              </button>
              <div>
                <h1 className="font-extrabold text-base flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#22C55E]" />
                  {t.adminDashboard}
                </h1>
                <p className="text-[11px] text-slate-400">إدارة منصة PopUse ليبيا</p>
              </div>
            </div>
          </div>

          <div className="p-4 space-y-4">
            <div className="grid grid-cols-4 gap-1.5 bg-white p-1.5 rounded-2xl border border-slate-200">
              {[
                { id: 'stats', label: 'الإحصائيات' },
                { id: 'users', label: `المستخدمون (${users.length})` },
                { id: 'listings', label: `الإعلانات (${listings.length})` },
                { id: 'bookings', label: `الحجوزات (${bookings.length})` },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setAdminTab(tab.id)}
                  className={`py-2 rounded-xl text-[11px] font-bold transition ${
                    adminTab === tab.id ? 'bg-[#16A34A] text-white' : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {adminTab === 'stats' && (
              <div className="space-y-4">
                <div className="bg-gradient-to-br from-[#16A34A] to-[#14532D] text-white p-5 rounded-2xl shadow-lg">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-emerald-100 font-bold">صافي أرباح المنصة من العمولات</span>
                    <Coins className="w-5 h-5 text-emerald-200" />
                  </div>
                  <div className="text-3xl font-black">{totalCommissionProfitLyd.toFixed(2)} د.ل</div>
                  <p className="text-[11px] text-emerald-100 mt-1">
                    إجمالي عمولات المستأجرين ({commissionSettings.renterFeePct}%) + عمولات الملاك ({commissionSettings.ownerFeePct}%)
                  </p>
                </div>

                <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm space-y-3">
                  <h3 className="font-bold text-sm text-slate-900 flex items-center gap-1.5">
                    <Percent className="w-4 h-4 text-[#16A34A]" />
                    التحكم في نسب عمولة التطبيق
                  </h3>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-[11px] font-bold text-slate-600 block mb-1">
                        رسوم خدمة المستأجر (%)
                      </label>
                      <input
                        type="number"
                        min="0"
                        max="50"
                        value={commissionSettings.renterFeePct}
                        onChange={(e) =>
                          setCommissionSettings({
                            ...commissionSettings,
                            renterFeePct: Number(e.target.value),
                          })
                        }
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm font-black text-[#16A34A]"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] font-bold text-slate-600 block mb-1">
                        عمولة المالك (%)
                      </label>
                      <input
                        type="number"
                        min="0"
                        max="50"
                        value={commissionSettings.ownerFeePct}
                        onChange={(e) =>
                          setCommissionSettings({
                            ...commissionSettings,
                            ownerFeePct: Number(e.target.value),
                          })
                        }
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm font-black text-[#16A34A]"
                      />
                    </div>
                  </div>
                  <p className="text-[11px] text-slate-400">
                    * أي تعديل في النسب يُطبق فوراً على جميع الحجوزات الجديدة في التطبيق.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
                    <Users className="w-6 h-6 text-[#16A34A] mb-2" />
                    <span className="text-2xl font-black text-slate-900">{users.length}</span>
                    <span className="text-xs text-slate-500 block">إجمالي المستخدمين</span>
                  </div>
                  <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
                    <Package className="w-6 h-6 text-blue-600 mb-2" />
                    <span className="text-2xl font-black text-slate-900">{listings.length}</span>
                    <span className="text-xs text-slate-500 block">إجمالي الأغراض</span>
                  </div>
                  <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
                    <BarChart3 className="w-6 h-6 text-emerald-600 mb-2" />
                    <span className="text-xl font-black text-slate-900">{totalVolumeLyd.toFixed(0)} د.ل</span>
                    <span className="text-xs text-slate-500 block">حجم التداولات المعتمدة</span>
                  </div>
                  <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
                    <AlertTriangle className="w-6 h-6 text-amber-500 mb-2" />
                    <span className="text-2xl font-black text-amber-600">{reportedListings.length}</span>
                    <span className="text-xs text-slate-500 block">بلاغات قيد المراجعة</span>
                  </div>
                </div>

                <div className="bg-white p-4 rounded-2xl border border-slate-100 space-y-3">
                  <h3 className="font-bold text-sm text-slate-900 flex items-center gap-1.5">
                    <Flag className="w-4 h-4 text-red-500" />
                    الإعلانات المبلّغ عنها ({reportedListings.length})
                  </h3>
                  {reportedListings.length === 0 ? (
                    <p className="text-xs text-slate-400">لا توجد بلاغات معلقة حالياً.</p>
                  ) : (
                    reportedListings.map((item) => (
                      <div key={item.id} className="p-3 rounded-xl bg-red-50/60 border border-red-100 space-y-2">
                        <div className="font-bold text-xs text-slate-900">{item.title}</div>
                        <p className="text-[11px] text-red-700">سبب البلاغ: {item.reportReason}</p>
                        <div className="flex gap-2">
                          <button
                            onClick={() => {
                              setListings((prev) =>
                                prev.map((l) => (l.id === item.id ? { ...l, status: 'active' } : l))
                              );
                              showToast('تمت الموافقة على الإعلان وإزالة البلاغ');
                            }}
                            className="flex-1 py-1.5 rounded-lg bg-[#16A34A] text-white text-xs font-bold"
                          >
                            اعتماد الإعلان
                          </button>
                          <button
                            onClick={() => {
                              setListings((prev) =>
                                prev.map((l) => (l.id === item.id ? { ...l, status: 'rejected' } : l))
                              );
                              showToast('تم رفض وحجب الإعلان');
                            }}
                            className="flex-1 py-1.5 rounded-lg bg-red-600 text-white text-xs font-bold"
                          >
                            حجب الإعلان
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}

            {adminTab === 'users' && (
              <div className="space-y-2.5">
                {users.map((u) => (
                  <div key={u.id} className="bg-white p-3.5 rounded-2xl border border-slate-100 space-y-2.5">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-bold text-sm text-slate-900 flex items-center gap-1.5">
                          {u.name}
                          {u.role === 'admin' && (
                            <span className="text-[10px] px-2 py-0.5 rounded bg-slate-900 text-white">Admin</span>
                          )}
                        </div>
                        <p className="text-xs text-slate-500">
                          {u.city} • {u.phone}
                        </p>
                      </div>
                      <div className="text-left">
                        <span className="text-[10px] text-slate-400 block">رصيد المحفظة</span>
                        <span className="font-black text-xs text-[#16A34A]">
                          {Number(u.walletBalance || 0).toFixed(2)} د.ل
                        </span>
                      </div>
                    </div>
                    {u.role !== 'admin' && (
                      <div className="flex gap-2 pt-2 border-t border-slate-100">
                        <button
                          onClick={() => {
                            setUsers((prev) =>
                              prev.map((item) =>
                                item.id === u.id
                                  ? { ...item, walletBalance: Number(item.walletBalance || 0) + 20 }
                                  : item
                              )
                            );
                            showToast(`تمت إضافة 20 د.ل لرصيد ${u.name}`);
                          }}
                          className="flex-1 py-1.5 rounded-xl bg-[#DCFCE7] text-[#15803D] text-xs font-bold"
                        >
                          + شحن 20 د.ل
                        </button>
                        <button
                          onClick={() => {
                            setUsers((prev) =>
                              prev.map((item) =>
                                item.id === u.id ? { ...item, suspended: !item.suspended } : item
                              )
                            );
                            showToast(u.suspended ? 'تم تفعيل حساب المستخدم' : 'تم إيقاف حساب المستخدم');
                          }}
                          className={`flex-1 py-1.5 rounded-xl text-xs font-bold ${
                            u.suspended ? 'bg-slate-800 text-white' : 'bg-red-50 text-red-600'
                          }`}
                        >
                          {u.suspended ? 'تفعيل الحساب' : 'إيقاف الحساب'}
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}

            {adminTab === 'listings' && (
              <div className="space-y-2.5">
                {listings.map((l) => (
                  <div key={l.id} className="bg-white p-3.5 rounded-2xl border border-slate-100 flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <h4 className="font-bold text-xs text-slate-900 truncate">{l.title}</h4>
                      <p className="text-[11px] text-slate-500">
                        {l.city} • {Number(l.dailyPrice ?? l.pricePerDay ?? 0)} د.ل/يوم • الحالة: {l.status}
                      </p>
                    </div>
                    <button
                      onClick={() => handleDeleteListing(l.id)}
                      className="p-2 rounded-xl bg-red-50 text-red-600 shrink-0"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}

            {adminTab === 'bookings' && (
              <div className="space-y-2.5">
                {bookings.map((b) => {
                  const item = listings.find((l) => l.id === b.listingId);
                  const totalComm = Number(b.renterFee || 0) + Number(b.ownerCommission || 0);
                  return (
                    <div key={b.id} className="bg-white p-3.5 rounded-2xl border border-slate-100 text-xs space-y-1.5">
                      <div className="flex justify-between items-center">
                        <span className="font-bold text-slate-900">{item?.title || 'غرض مؤجر'}</span>
                        <span className="px-2 py-0.5 rounded bg-slate-100 font-bold text-[10px]">{b.status}</span>
                      </div>
                      <div className="flex justify-between text-slate-500">
                        <span>قيمة الإيجار: {b.basePrice ?? b.totalPrice} د.ل</span>
                        <span className="font-black text-[#16A34A]">ربح المنصة: +{totalComm.toFixed(2)} د.ل</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      );
    }

    if (subScreen.name === 'wallet') {
      const myTx = walletTransactions.filter((tx) => tx.userId === activeUser.id);
      return (
        <div className="pb-24 bg-slate-50 min-h-screen">
          <div className="bg-white px-4 py-3.5 border-b border-slate-100 flex items-center gap-3 sticky top-0 z-10">
            <button onClick={() => setSubScreen(null)} className="p-2 rounded-xl bg-slate-100">
              {lang === 'ar' ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
            </button>
            <h1 className="font-extrabold text-base text-slate-900">محفظة PopUse والعمولات</h1>
          </div>

          <div className="p-4 space-y-4">
            <div className="bg-gradient-to-br from-[#16A34A] to-[#15803D] rounded-3xl p-5 text-white shadow-lg shadow-emerald-600/20">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-emerald-100 font-bold">الرصيد المتاح لتغطية العمولات</span>
                <Wallet className="w-5 h-5 text-emerald-200" />
              </div>
              <div className="text-3xl font-black mb-4">
                {Number(activeUser.walletBalance || 0).toFixed(2)} <span className="text-base font-bold">د.ل</span>
              </div>
              <button
                onClick={() => setTopUpModalOpen(true)}
                className="w-full py-3 rounded-xl bg-white text-[#15803D] font-extrabold text-xs shadow flex items-center justify-center gap-2"
              >
                <CreditCard className="w-4 h-4" />
                + شحن المحفظة (تداول / موبي كاش / سداد)
              </button>
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-3.5 text-xs text-amber-900 leading-relaxed">
              <strong>كيف تعمل عمولة PopUse؟</strong>
              <p className="mt-1">
                نشر الإعلانات مجاني 100%. عند موافقتك على أي طلب استئجار، تُقتطع عمولة المنصة ({commissionSettings.ownerFeePct}%) تلقائياً من رصيد محفظتك، بينما تستلم قيمة الإيجار نقداً أو بالتحويل مباشرة من المستأجر.
              </p>
            </div>

            <div className="space-y-2.5">
              <h3 className="font-extrabold text-sm text-slate-900">سجل العمليات المالية</h3>
              {myTx.length === 0 ? (
                <div className="bg-white p-8 rounded-2xl text-center text-xs text-slate-400">
                  لا توجد عمليات مالية مسجلة بعد
                </div>
              ) : (
                myTx.map((tx) => (
                  <div
                    key={tx.id}
                    className="bg-white p-3.5 rounded-2xl border border-slate-100 flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                          tx.type === 'credit' ? 'bg-[#DCFCE7] text-[#16A34A]' : 'bg-red-50 text-red-600'
                        }`}
                      >
                        {tx.type === 'credit' ? (
                          <ArrowDownLeft className="w-4 h-4" />
                        ) : (
                          <ArrowUpRight className="w-4 h-4" />
                        )}
                      </div>
                      <div>
                        <p className="font-bold text-xs text-slate-900">{tx.title}</p>
                        <span className="text-[10px] text-slate-400">{tx.date}</span>
                      </div>
                    </div>
                    <span
                      className={`font-black text-xs shrink-0 ${
                        tx.type === 'credit' ? 'text-[#16A34A]' : 'text-red-600'
                      }`}
                    >
                      {tx.amount > 0 ? `+${tx.amount.toFixed(2)}` : tx.amount.toFixed(2)} د.ل
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>

          {topUpModalOpen && (
            <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
              <form onSubmit={handleWalletTopUp} className="bg-white rounded-3xl w-full max-w-sm p-5 space-y-4">
                <h3 className="font-extrabold text-base text-slate-900 flex items-center gap-2">
                  <CreditCard className="w-5 h-5 text-[#16A34A]" />
                  شحن رصيد محفظة PopUse
                </h3>

                <div>
                  <label className="text-xs font-bold text-slate-600 block mb-1.5">اختر وسيلة الدفع الليبية</label>
                  <select
                    value={topUpMethod}
                    onChange={(e) => setTopUpMethod(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-bold bg-white"
                  >
                    <option value="موبي كاش (MobiCash)">موبي كاش (MobiCash)</option>
                    <option value="بطاقة تداول (Tadawul)">بطاقة تداول (Tadawul)</option>
                    <option value="خدمة سداد (Sadad)">خدمة سداد (Sadad)</option>
                    <option value="كرت شحن PopUse">كرت شحن PopUse</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-600 block mb-1.5">المبلغ (د.ل)</label>
                  <div className="grid grid-cols-3 gap-2 mb-2">
                    {['25', '50', '100'].map((preset) => (
                      <button
                        type="button"
                        key={preset}
                        onClick={() => setTopUpAmount(preset)}
                        className={`py-2 rounded-xl text-xs font-bold border ${
                          topUpAmount === preset
                            ? 'bg-[#DCFCE7] border-[#16A34A] text-[#15803D]'
                            : 'border-slate-200 text-slate-600'
                        }`}
                      >
                        {preset} د.ل
                      </button>
                    ))}
                  </div>
                  <input
                    type="number"
                    min="5"
                    required
                    value={topUpAmount}
                    onChange={(e) => setTopUpAmount(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-black"
                  />
                </div>

                <div className="flex gap-2">
                  <button
                    type="submit"
                    className="flex-1 py-3 rounded-xl bg-[#16A34A] text-white font-bold text-xs"
                  >
                    تأكيد الشحن
                  </button>
                  <button
                    type="button"
                    onClick={() => setTopUpModalOpen(false)}
                    className="flex-1 py-3 rounded-xl bg-slate-100 text-slate-700 font-bold text-xs"
                  >
                    إلغاء
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      );
    }

    if (subScreen.name === 'supabaseConfig') {
      return (
        <div className="pb-24 bg-slate-50 min-h-screen">
          <div className="bg-white px-4 py-3.5 border-b border-slate-100 flex items-center gap-3">
            <button onClick={() => setSubScreen(null)} className="p-2 rounded-xl bg-slate-100">
              {lang === 'ar' ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
            </button>
            <h1 className="font-extrabold text-base text-slate-900">إعدادات الربط السحابي (Supabase)</h1>
          </div>

          <div className="p-4 space-y-4">
            <div className="bg-white p-4 rounded-2xl border border-slate-100 space-y-3">
              <div className="flex items-center gap-2 text-[#16A34A] font-bold text-sm">
                <Database className="w-5 h-5" />
                <span>اتصال قاعدة البيانات الحية</span>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed">
                يعمل التطبيق حالياً بقاعدة بيانات مدمجة دائمة الحفظ. للربط مع مشروع Supabase الخاص بك، أدخل بيانات المشروع أدناه:
              </p>
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Supabase Project URL</label>
                <input
                  type="url"
                  placeholder="https://xxxxx.supabase.co"
                  value={supabaseConfig.url}
                  onChange={(e) => setSupabaseConfig({ ...supabaseConfig, url: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Supabase Anon Public Key</label>
                <input
                  type="text"
                  placeholder="eyJhbGciOiJIUzI1NiIsInR5cCI6..."
                  value={supabaseConfig.anonKey}
                  onChange={(e) => setSupabaseConfig({ ...supabaseConfig, anonKey: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs"
                />
              </div>
              <button
                onClick={() => {
                  const updated = { ...supabaseConfig, connected: Boolean(supabaseConfig.url && supabaseConfig.anonKey) };
                  setSupabaseConfig(updated);
                  showToast('تم حفظ إعدادات Supabase بنجاح');
                  setSubScreen(null);
                }}
                className="w-full py-3 rounded-xl bg-[#16A34A] text-white font-bold text-xs"
              >
                حفظ وتفعيل الاتصال
              </button>
            </div>
          </div>
        </div>
      );
    }

    return null;
  };

  const renderMainTabs = () => {
    if (activeTab === 'home') {
      return (
        <div className="pb-24">
          <div className="bg-white px-4 pt-4 pb-3 border-b border-slate-100 sticky top-0 z-20">
            <div className="flex items-center justify-between mb-3">
              <PopUseLogo size="sm" />

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')}
                  className="px-2.5 py-1.5 rounded-xl bg-slate-100 text-xs font-bold text-slate-700"
                >
                  {lang === 'ar' ? 'EN' : 'عربي'}
                </button>
                <button
                  onClick={() => setSubScreen({ name: 'favorites' })}
                  className="p-2 rounded-xl bg-slate-100 text-slate-700 relative"
                >
                  <Heart className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setSubScreen({ name: 'notifications' })}
                  className="p-2 rounded-xl bg-slate-100 text-slate-700 relative"
                >
                  <Bell className="w-4 h-4" />
                  {unreadNotifsCount > 0 && (
                    <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-red-500 text-white text-[10px] font-bold flex items-center justify-center">
                      {unreadNotifsCount}
                    </span>
                  )}
                </button>
              </div>
            </div>

            <div className="flex gap-2">
              <select
                value={selectedCity}
                onChange={(e) => setSelectedCity(e.target.value)}
                className="px-3 py-2.5 rounded-xl bg-[#DCFCE7]/60 text-[#15803D] font-bold text-xs outline-none border border-[#16A34A]/20"
              >
                <option value="all">📍 {t.allCities}</option>
                {t.cities.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>

              <button
                onClick={() => setActiveTab('search')}
                className="flex-1 px-3.5 py-2.5 rounded-xl bg-slate-100 text-slate-400 text-xs flex items-center gap-2"
              >
                <Search className="w-4 h-4 text-slate-400" />
                <span>ابحث عن كاميرا، مولد، خيمة، أدوات...</span>
              </button>
            </div>
          </div>

          <div className="p-4 space-y-5">
            <div className="rounded-3xl bg-gradient-to-br from-[#16A34A] to-[#15803D] p-5 text-white shadow-lg shadow-emerald-600/20 relative overflow-hidden">
              <div className="relative z-10 max-w-[75%]">
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-white/20 text-[11px] font-bold mb-2">
                  🇱🇾 سوق الإيجار التشاركي في ليبيا
                </span>
                <h2 className="text-lg font-black leading-snug mb-1.5">
                  استأجر ما تحتاجه أو أجّر أغراضك واكسب دخلاً إضافياً
                </h2>
                <button
                  onClick={() => setActiveTab('add')}
                  className="mt-2 px-4 py-2 rounded-xl bg-white text-[#15803D] font-extrabold text-xs shadow"
                >
                  + اعرض غرضك الآن
                </button>
              </div>
              <div className="absolute -bottom-6 -left-6 w-32 h-32 rounded-full bg-white/10" />
            </div>

            <div>
              <div className="flex items-center justify-between mb-2.5">
                <h3 className="font-extrabold text-sm text-slate-900">التصنيفات</h3>
                <button
                  onClick={() => setSelectedCategory('all')}
                  className="text-xs font-bold text-[#16A34A]"
                >
                  عرض الكل
                </button>
              </div>
              <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
                <button
                  onClick={() => setSelectedCategory('all')}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold shrink-0 border transition ${
                    selectedCategory === 'all'
                      ? 'bg-[#16A34A] text-white border-[#16A34A]'
                      : 'bg-white text-slate-700 border-slate-200'
                  }`}
                >
                  {t.allCategories}
                </button>
                {t.categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold shrink-0 border flex items-center gap-1.5 transition ${
                      selectedCategory === cat.id
                        ? 'bg-[#16A34A] text-white border-[#16A34A]'
                        : 'bg-white text-slate-700 border-slate-200'
                    }`}
                  >
                    <span>{cat.icon}</span>
                    <span>{cat.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-extrabold text-sm text-slate-900">{t.featured}</h3>
                <span className="text-xs text-slate-400">{filteredListings.length} غرض</span>
              </div>

              {filteredListings.length === 0 ? (
                <div className="bg-white rounded-2xl p-10 text-center border border-slate-100">
                  <Package className="w-10 h-10 text-slate-300 mx-auto mb-2" />
                  <p className="text-xs text-slate-500">{t.empty}</p>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-3">
                  {filteredListings.map((item) => {
                    const isFav = favorites.includes(item.id);
                    const dailyVal = Number(item.dailyPrice ?? item.pricePerDay ?? 0);
                    return (
                      <div
                        key={item.id}
                        onClick={() => setSubScreen({ name: 'itemDetails', itemId: item.id })}
                        className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100 flex flex-col cursor-pointer hover:shadow-md transition"
                      >
                        <div className="relative h-32 bg-slate-200">
                          <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleFavorite(item.id);
                            }}
                            className="absolute top-2 left-2 p-1.5 rounded-full bg-white/90 text-slate-600 shadow"
                          >
                            <Heart className={`w-3.5 h-3.5 ${isFav ? 'fill-red-500 text-red-500' : ''}`} />
                          </button>
                          <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded-md bg-black/60 text-white text-[10px] font-semibold">
                            {item.city}
                          </span>
                        </div>

                        <div className="p-3 flex-1 flex flex-col justify-between">
                          <h4 className="font-bold text-xs text-slate-900 line-clamp-2 leading-snug mb-2">
                            {item.title}
                          </h4>
                          <div className="flex items-center justify-between pt-1.5 border-t border-slate-100">
                            <span className="font-black text-xs text-[#16A34A]">
                              {dailyVal} {t.perDay}
                            </span>
                            <span
                              className={`w-2 h-2 rounded-full ${
                                item.available ? 'bg-[#16A34A]' : 'bg-red-400'
                              }`}
                            />
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      );
    }

    if (activeTab === 'search') {
      return (
        <div className="pb-24">
          <div className="bg-white p-4 border-b border-slate-100 sticky top-0 z-10 space-y-3">
            <h1 className="font-extrabold text-base text-slate-900">البحث والفلاتر المتقدمة</h1>

            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute right-3.5 top-3.5" />
              <input
                type="text"
                placeholder="اكتب اسم الغرض أو الوصف..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pr-10 pl-4 py-2.5 rounded-xl bg-slate-100 text-sm outline-none focus:ring-2 focus:ring-[#16A34A]"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <select
                value={selectedCity}
                onChange={(e) => setSelectedCity(e.target.value)}
                className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold bg-white"
              >
                <option value="all">{t.allCities}</option>
                {t.cities.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>

              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold bg-white"
              >
                <option value="all">كل التصنيفات</option>
                {t.categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>{cat.label}</option>
                ))}
              </select>
            </div>

            <div className="flex items-center justify-between gap-4 pt-1">
              <div className="flex-1">
                <div className="flex justify-between text-[11px] font-bold text-slate-600 mb-1">
                  <span>الحد الأقصى للسعر اليومي</span>
                  <span className="text-[#16A34A]">{maxPriceFilter} د.ل</span>
                </div>
                <input
                  type="range"
                  min="20"
                  max="1000"
                  step="10"
                  value={maxPriceFilter}
                  onChange={(e) => setMaxPriceFilter(Number(e.target.value))}
                  className="w-full accent-[#16A34A]"
                />
              </div>

              <label className="flex items-center gap-1.5 text-xs font-bold text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={onlyAvailableFilter}
                  onChange={(e) => setOnlyAvailableFilter(e.target.checked)}
                  className="accent-[#16A34A] w-4 h-4"
                />
                <span>المتاح فقط</span>
              </label>
            </div>
          </div>

          <div className="p-4 space-y-3">
            <p className="text-xs font-bold text-slate-500">نتائج البحث ({filteredListings.length})</p>
            {filteredListings.map((item) => {
              const dailyVal = Number(item.dailyPrice ?? item.pricePerDay ?? 0);
              return (
                <div
                  key={item.id}
                  onClick={() => setSubScreen({ name: 'itemDetails', itemId: item.id })}
                  className="bg-white p-3 rounded-2xl shadow-sm border border-slate-100 flex gap-3 cursor-pointer"
                >
                  <img src={item.image} alt={item.title} className="w-20 h-20 rounded-xl object-cover shrink-0" />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
                      <span>{item.city}</span>
                      <span>•</span>
                      <span className={item.available ? 'text-[#16A34A] font-bold' : 'text-red-500'}>
                        {item.available ? t.available : t.unavailable}
                      </span>
                    </div>
                    <h3 className="font-bold text-sm text-slate-900 truncate mt-0.5">{item.title}</h3>
                    <p className="text-sm font-black text-[#16A34A] mt-2">
                      {dailyVal} {t.perDay}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      );
    }

    if (activeTab === 'add') {
      const presetImages = [
        { label: 'كاميرا', url: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=800&q=80' },
        { label: 'معدات', url: 'https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=800&q=80' },
        { label: 'رحلات', url: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=800&q=80' },
        { label: 'ألعاب', url: 'https://images.unsplash.com/photo-1606813907291-d86efa9b94db?auto=format&fit=crop&w=800&q=80' },
      ];

      return (
        <div className="pb-24">
          <div className="bg-white px-4 py-3.5 border-b border-slate-100">
            <h1 className="font-extrabold text-base text-slate-900">أضف غرضاً جديداً للإيجار</h1>
            <p className="text-xs text-slate-500">اعرض غرضك وحدد السعر اليومي والأسبوعي بالدينار الليبي</p>
          </div>

          <form onSubmit={(e) => handleSaveListing(e, null)} className="p-4 space-y-4">
            <div className="bg-white p-4 rounded-2xl border border-slate-100 space-y-3.5">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1.5">صورة الغرض</label>
                <div className="h-40 rounded-2xl overflow-hidden bg-slate-100 mb-2 relative">
                  <img src={itemForm.image} alt="Preview" className="w-full h-full object-cover" />
                </div>
                <div className="flex gap-2 overflow-x-auto pb-1">
                  {presetImages.map((p) => (
                    <button
                      type="button"
                      key={p.label}
                      onClick={() => setItemForm({ ...itemForm, image: p.url })}
                      className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-[#DCFCE7] text-xs font-bold text-slate-700 shrink-0"
                    >
                      صورة {p.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">اسم الغرض *</label>
                <input
                  type="text"
                  required
                  placeholder="مثال: كاميرا Canon أو مولد كهربائي..."
                  value={itemForm.title}
                  onChange={(e) => setItemForm({ ...itemForm, title: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:border-[#16A34A]"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">الوصف والتفاصيل *</label>
                <textarea
                  rows={3}
                  required
                  placeholder="اذكر حالة الغرض، الملحقات المشمولة، وشروط الاستخدام..."
                  value={itemForm.description}
                  onChange={(e) => setItemForm({ ...itemForm, description: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:border-[#16A34A]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">التصنيف</label>
                  <select
                    value={itemForm.category}
                    onChange={(e) => setItemForm({ ...itemForm, category: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-xs font-bold bg-white"
                  >
                    {t.categories.map((c) => (
                      <option key={c.id} value={c.id}>{c.label}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">المدينة الليبية</label>
                  <select
                    value={itemForm.city}
                    onChange={(e) => setItemForm({ ...itemForm, city: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-xs font-bold bg-white"
                  >
                    {t.cities.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">السعر اليومي (د.ل) *</label>
                  <input
                    type="number"
                    required
                    min="1"
                    placeholder="50"
                    value={itemForm.dailyPrice}
                    onChange={(e) => setItemForm({ ...itemForm, dailyPrice: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-bold"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">السعر الأسبوعي (د.ل)</label>
                  <input
                    type="number"
                    min="1"
                    placeholder="300"
                    value={itemForm.weeklyPrice}
                    onChange={(e) => setItemForm({ ...itemForm, weeklyPrice: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-bold"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-2xl bg-[#16A34A] hover:bg-[#15803D] text-white font-bold text-sm shadow-lg shadow-emerald-600/20 transition"
              >
                نشر الغرض في PopUse
              </button>
            </div>
          </form>
        </div>
      );
    }

    if (activeTab === 'messages') {
      const partnerIds = Array.from(
        new Set(
          messages
            .filter((m) => m.senderId === currentUser.id || m.receiverId === currentUser.id)
            .map((m) => (m.senderId === currentUser.id ? m.receiverId : m.senderId))
        )
      );

      return (
        <div className="pb-24">
          <div className="bg-white px-4 py-3.5 border-b border-slate-100">
            <h1 className="font-extrabold text-base text-slate-900">{t.messages}</h1>
          </div>

          <div className="p-4 space-y-2.5">
            {partnerIds.length === 0 ? (
              <div className="text-center py-16 bg-white rounded-2xl">
                <MessageCircle className="w-12 h-12 text-slate-300 mx-auto mb-2" />
                <p className="text-sm text-slate-500">لا توجد محادثات خاصة بعد</p>
              </div>
            ) : (
              partnerIds.map((pid) => {
                const partner = users.find((u) => u.id === pid);
                const thread = messages.filter(
                  (m) =>
                    (m.senderId === currentUser.id && m.receiverId === pid) ||
                    (m.senderId === pid && m.receiverId === currentUser.id)
                );
                const lastMsg = thread[thread.length - 1];
                return (
                  <div
                    key={pid}
                    onClick={() =>
                      setSubScreen({ name: 'chat', partnerId: pid, listingId: lastMsg?.listingId })
                    }
                    className="bg-white p-3.5 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-3 cursor-pointer"
                  >
                    <div className="w-11 h-11 rounded-full bg-[#DCFCE7] text-[#15803D] font-black flex items-center justify-center shrink-0">
                      {partner?.name.charAt(0)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-center">
                        <h3 className="font-bold text-sm text-slate-900">{partner?.name}</h3>
                        <span className="text-[10px] text-slate-400">{lastMsg?.time}</span>
                      </div>
                      <p className="text-xs text-slate-500 truncate mt-0.5">{lastMsg?.text}</p>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      );
    }

    if (activeTab === 'profile') {
      return (
        <div className="pb-24">
          <div className="bg-gradient-to-br from-[#16A34A] to-[#15803D] p-6 text-white">
            <div className="flex items-center gap-3.5">
              <div className="w-16 h-16 rounded-2xl bg-white text-[#15803D] font-black text-2xl flex items-center justify-center shadow">
                {activeUser.name.charAt(0)}
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <h1 className="font-extrabold text-lg">{activeUser.name}</h1>
                  <ShieldCheck className="w-4 h-4 text-emerald-200" />
                </div>
                <p className="text-xs text-emerald-100">
                  {activeUser.city} • {activeUser.phone}
                </p>
                <span className="inline-block mt-1.5 px-2.5 py-0.5 rounded-full bg-white/20 text-[10px] font-bold">
                  {activeUser.role === 'admin' ? 'مدير النظام (Admin)' : 'عضو موثّق في PopUse'}
                </span>
              </div>
            </div>
          </div>

          <div className="p-4 space-y-3 -mt-3">
            <div
              onClick={() => setSubScreen({ name: 'wallet' })}
              className="bg-white p-4 rounded-2xl border border-[#16A34A]/30 shadow-sm flex items-center justify-between cursor-pointer hover:bg-[#DCFCE7]/20 transition"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#DCFCE7] text-[#16A34A] flex items-center justify-center">
                  <Wallet className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs text-slate-500 block">محفظة PopUse (رصيد العمولات)</span>
                  <span className="text-base font-black text-[#16A34A]">
                    {Number(activeUser.walletBalance || 0).toFixed(2)} د.ل
                  </span>
                </div>
              </div>
              <span className="px-3 py-1.5 rounded-xl bg-[#16A34A] text-white text-xs font-bold">
                شحن / السجل
              </span>
            </div>

            {activeUser.role === 'admin' && (
              <button
                onClick={() => setSubScreen({ name: 'admin' })}
                className="w-full p-4 rounded-2xl bg-slate-900 text-white font-bold text-sm flex items-center justify-between shadow-lg"
              >
                <span className="flex items-center gap-2.5">
                  <ShieldCheck className="w-5 h-5 text-[#22C55E]" />
                  {t.adminDashboard}
                </span>
                <span className="text-xs bg-[#16A34A] px-2.5 py-1 rounded-lg">لوحة التحكم والعمولات</span>
              </button>
            )}

            <div className="bg-white rounded-2xl border border-slate-100 divide-y divide-slate-100 shadow-sm">
              <button
                onClick={() => setSubScreen({ name: 'bookings' })}
                className="w-full p-4 flex items-center justify-between text-sm font-bold text-slate-800"
              >
                <span className="flex items-center gap-3">
                  <Calendar className="w-5 h-5 text-[#16A34A]" />
                  {t.myBookings}
                </span>
                {pendingIncomingCount > 0 && (
                  <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 text-xs font-extrabold">
                    {pendingIncomingCount} جديد
                  </span>
                )}
              </button>

              <button
                onClick={() => setSubScreen({ name: 'myListings' })}
                className="w-full p-4 flex items-center justify-between text-sm font-bold text-slate-800"
              >
                <span className="flex items-center gap-3">
                  <Package className="w-5 h-5 text-[#16A34A]" />
                  {t.myListings}
                </span>
                <span className="text-xs text-slate-400">
                  {listings.filter((l) => l.ownerId === currentUser.id).length}
                </span>
              </button>

              <button
                onClick={() => setSubScreen({ name: 'favorites' })}
                className="w-full p-4 flex items-center justify-between text-sm font-bold text-slate-800"
              >
                <span className="flex items-center gap-3">
                  <Heart className="w-5 h-5 text-[#16A34A]" />
                  {t.favorites}
                </span>
                <span className="text-xs text-slate-400">{favorites.length}</span>
              </button>

              <button
                onClick={() => setSubScreen({ name: 'notifications' })}
                className="w-full p-4 flex items-center justify-between text-sm font-bold text-slate-800"
              >
                <span className="flex items-center gap-3">
                  <Bell className="w-5 h-5 text-[#16A34A]" />
                  {t.notifications}
                </span>
                {unreadNotifsCount > 0 && (
                  <span className="px-2 py-0.5 rounded-full bg-red-100 text-red-600 text-xs font-bold">
                    {unreadNotifsCount}
                  </span>
                )}
              </button>
            </div>

            <div className="bg-white rounded-2xl border border-slate-100 divide-y divide-slate-100 shadow-sm">
              <button
                onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')}
                className="w-full p-4 flex items-center justify-between text-sm font-bold text-slate-800"
              >
                <span className="flex items-center gap-3">
                  <Globe className="w-5 h-5 text-slate-500" />
                  اللغة / Language
                </span>
                <span className="text-xs font-extrabold text-[#16A34A]">
                  {lang === 'ar' ? 'العربية (RTL)' : 'English (LTR)'}
                </span>
              </button>

              <button
                onClick={() => setSubScreen({ name: 'supabaseConfig' })}
                className="w-full p-4 flex items-center justify-between text-sm font-bold text-slate-800"
              >
                <span className="flex items-center gap-3">
                  <Database className="w-5 h-5 text-slate-500" />
                  إعدادات Supabase السحابية
                </span>
                <span className="text-[11px] px-2 py-0.5 rounded bg-[#DCFCE7] text-[#15803D]">
                  {supabaseConfig.connected ? 'متصل' : 'جاهز'}
                </span>
              </button>

              <button
                onClick={() => {
                  setCurrentUser(null);
                  setAppStage('auth');
                }}
                className="w-full p-4 flex items-center gap-3 text-sm font-bold text-red-600"
              >
                <LogOut className="w-5 h-5" />
                {t.logout}
              </button>
            </div>
          </div>
        </div>
      );
    }

    return null;
  };

  return (
    <div dir={t.dir} className="min-h-screen bg-slate-200/70 flex justify-center font-sans">
      <div className="w-full max-w-md bg-slate-50 min-h-screen shadow-2xl relative flex flex-col">
        {toast && (
          <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-sm">
            <div
              className={`px-4 py-3 rounded-2xl shadow-xl text-white text-xs font-bold flex items-center gap-2 ${
                toast.type === 'error' ? 'bg-red-600' : 'bg-slate-900'
              }`}
            >
              <CheckCircle2 className="w-4 h-4 text-[#22C55E] shrink-0" />
              <span>{toast.msg}</span>
            </div>
          </div>
        )}

        <div className="flex-1">{subScreen ? renderSubScreen() : renderMainTabs()}</div>

        {subScreen?.name !== 'chat' && (
          <nav className="fixed bottom-0 w-full max-w-md bg-white border-t border-slate-200 px-2 py-2 flex items-center justify-around z-30">
            {[
              { id: 'home', label: t.home, icon: Home },
              { id: 'search', label: t.search, icon: Search },
              { id: 'add', label: t.add, icon: PlusCircle, primary: true },
              { id: 'messages', label: t.messages, icon: MessageCircle },
              { id: 'profile', label: t.profile, icon: User, badge: pendingIncomingCount },
            ].map((nav) => {
              const Icon = nav.icon;
              const isActive = !subScreen && activeTab === nav.id;
              return (
                <button
                  key={nav.id}
                  onClick={() => {
                    setSubScreen(null);
                    setActiveTab(nav.id);
                  }}
                  className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-xl relative transition ${
                    nav.primary
                      ? 'text-[#16A34A]'
                      : isActive
                      ? 'text-[#16A34A]'
                      : 'text-slate-400 hover:text-slate-600'
                  }`}
                >
                  {nav.primary ? (
                    <div className="w-11 h-11 -mt-5 rounded-2xl bg-[#16A34A] text-white flex items-center justify-center shadow-lg shadow-emerald-600/30">
                      <Icon className="w-6 h-6" />
                    </div>
                  ) : (
                    <Icon className="w-5 h-5" />
                  )}
                  <span className="text-[10px] font-bold mt-1">{nav.label}</span>
                  {nav.badge > 0 && (
                    <span className="absolute top-0 right-1 w-4 h-4 rounded-full bg-amber-500 text-white text-[9px] font-black flex items-center justify-center">
                      {nav.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        )}
      </div>
    </div>
  );
}

const rootElement = document.getElementById('root');
if (rootElement) {
  createRoot(rootElement).render(<App />);
}
