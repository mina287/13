import React from 'react';

// المكون المرن للكارت (Reusable Card Component)
function CardItem({ image, title, description }) {
  return (
    <div className="col-12 col-sm-6 col-md-4 col-lg-3">
      <div className="card h-100 border border-1 border-light-subtle rounded-3 bg-white shadow-sm overflow-hidden" style={{ borderColor: '#e0e0e0' }}>
        {/* الصورة بنفس الأبعاد والتأطير */}
        <img 
          src={image} 
          className="card-img-top" 
          alt={title} 
          style={{ height: '240px', objectFit: 'cover', objectPosition: 'top' }} 
        />
        {/* نصوص الكارت بالخط الصغير والتنسيق النظيف */}
        <div className="card-body p-3 bg-white text-start">
          <h6 className="card-title fw-bold mb-1 text-dark" style={{ fontSize: '0.95rem' }}>{title}</h6>
          <p className="card-text text-muted mb-0" style={{ fontSize: '0.8rem' }}>{description}</p>
        </div>
      </div>
    </div>
  );
}

function App() {
  // البيانات الأربعة المطابقة تماماً لصور وأسماء كروت التمرين
  const cardsData = [
    { id: 1, image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=500&q=80', title: 'Card 1', description: 'This is the first card.' },
    { id: 2, image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=500&q=80', title: 'Card 2', description: 'This is the second card.' },
    { id: 3, image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=500&q=80', title: 'Card 3', description: 'This is the third card.' },
    { id: 4, image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=500&q=80', title: 'Card 4', description: 'This is the fourth card.' }
  ];

  return (
    // خلفية رمادية فاتحة جداً لإبراز بياض الكروت مثل الصورة المتوقعة
    <div className="w-100 min-vh-100 py-5" style={{ backgroundColor: '#f8f9fa' }}>
      <div className="container-fluid px-4">
        
        {/* صف العرض المتجاوب (Responsive Grid) باستخدام map() */}
        <div className="row g-3 justify-content-center">
          {cardsData.map((card) => (
            <CardItem 
              key={card.id}
              image={card.image}
              title={card.title}
              description={card.description}
            />
          ))}
        </div>

      </div>
    </div>
  );
}

export default App;