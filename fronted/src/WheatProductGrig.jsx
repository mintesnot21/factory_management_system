import { useInfiniteQuery } from '@tanstack/react-query';
import React, { useEffect } from 'react';
const sampleApiResponse = {
  success: true,
  length: 5,
  data: [
    {
      _id: "695cdf4c96e4d39e2abf0262",
      name: "Wheat Pollard",
      category: "flour",
      unit: "kg",
      standardPricePerKg: 15,
      isActive: true,
      description: "Mixture of bran and shorts, commonly used in animal feed",
      __v: 0,
      createdAt: "2026-01-06T10:09:16.755Z",
      updatedAt: "2026-01-06T10:09:16.755Z"
    },
    {
      _id: "695cdf4c96e4d39e2abf0263",
      name: "Wheat Germ",
      category: "byproduct",
      unit: "kg",
      standardPricePerKg: 25,
      isActive: true,
      description: "Nutrient-rich wheat germ extracted during milling",
      __v: 0,
      createdAt: "2026-01-06T10:09:16.755Z",
      updatedAt: "2026-01-06T10:09:16.755Z"
    },
    {
      _id: "695cdf4c96e4d39e2abf0264",
      name: "Screenings & Dust",
      category: "byproduct",
      unit: "kg",
      standardPricePerKg: 8,
      isActive: true,
      description: "Low-grade milling residue used for feed blending",
      __v: 0,
      createdAt: "2026-01-06T10:09:16.755Z",
      updatedAt: "2026-01-06T10:09:16.755Z"
    },
    {
      _id: "695cdf4c96e4d39e2abf0261",
      name: "Fine Wheat Bran",
      category: "bran",
      unit: "kg",
      standardPricePerKg: 18,
      isActive: true,
      description: "Fine-grade bran suitable for livestock and poultry feed",
      __v: 0,
      createdAt: "2026-01-06T10:09:16.755Z",
      updatedAt: "2026-01-06T10:09:16.755Z"
    },
    {
      _id: "695cdf4c96e4d39e2abf0260",
      name: "Wheat Bran",
      category: "bran",
      unit: "kg",
      standardPricePerKg: 20,
      isActive: true,
      description: "Wheat bran separated during milling, used for animal feed",
      __v: 0,
      createdAt: "2026-01-06T10:09:16.753Z",
      updatedAt: "2026-01-06T10:09:16.753Z"
    }
  ],
  cursor: "695cdf4c96e4d39e2abf0260"
};

// ============== HELPER: Get image for product ==============
const getProductImage = (category, name) => {
  // Using free, reliable placeholder images from Pexels
  const imageMap = {
    bran: "https://images.pexels.com/photos/5591665/pexels-photo-5591665.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop",
    flour: "https://images.pexels.com/photos/46174/straw-berries-wheat-nature-46174.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop",
    byproduct: "https://images.pexels.com/photos/3985329/pexels-photo-3985329.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop",
  };

  // Fallback for any other category
  const defaultImage = "https://images.pexels.com/photos/793761/pexels-photo-793761.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop";

  // Specific override for named products
  if (name.includes("Wheat Germ")) {
    return "https://images.pexels.com/photos/6000017/pexels-photo-6000017.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop";
  }
  if (name.includes("Screenings")) {
    return "https://images.pexels.com/photos/3985327/pexels-photo-3985327.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop";
  }

  return imageMap[category] || defaultImage;
};

// ============== MAIN COMPONENT ==============
const WheatProductGrid = () => {
  const products = sampleApiResponse.data;
  const loaderRef = React.useRef(null);
   let url = "http://localhost:5000/api/product?limit=3"
    async function fetchProducts({ pageParam=0  }) {
      try {
        if(pageParam != 0) {
          url += `&nextCursor=${pageParam}`
        }
        console.log("Fetching products with cursor: ", pageParam);
        const res = await fetch(url); 
        const data = await res.json(); 
        return data; // Assuming API returns { success, data, cursor }
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    }
    
  const {  data,
    error,
    isError,
    fetchNextPage,
    hasNextPage,
    isFetching,
    isFetchingNextPage,
    status,
  } = useInfiniteQuery({
    queryKey: ['products'],
    queryFn: fetchProducts,
    initialPageParam:0,
    getNextPageParam: (lastPage) => {
      return lastPage.cursor || undefined; // Return undefined to indicate no more pages
    }
  })
  console.log("has next page: ", hasNextPage)
  console.log("data: ", data)

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && hasNextPage) {
        console.log("Loader is visible, fetching next page...");
        fetchNextPage();
      }
    })
    if(loaderRef.current){
      observer.observe(loaderRef.current);
    }
    return () => {
      if(loaderRef.current){
        observer.unobserve(loaderRef.current);
      }
    }
  
  },[hasNextPage])
  if(isError){
    return <div style={{ padding: '2rem', textAlign: 'center', color: '#ef4444' }}>
      <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>Error Loading Products {error.message}</h2>
      <p style={{ marginTop: '0.5rem' }}>{error.message || "An unexpected error occurred while fetching products."}</p>
    </div>
  }

  console.log("error: ", error)

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2
    }).format(price);
  };

  // Format date
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div style={{ 
      width: '100%', 
      maxWidth: '1280px', 
      margin: '0 auto', 
      padding: '2rem 1rem',
      backgroundColor: '#f9fafb',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
    }}>
      {/* Header */}
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ 
          fontSize: '1.875rem', 
          fontWeight: 'bold', 
          color: '#1f2937',
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          margin: 0
        }}>
          <span role="img" aria-label="wheat">🌾</span>
          Wheat Milling Products
        </h1>
        <p style={{ 
          color: '#4b5563', 
          marginTop: '0.5rem',
          fontSize: '1rem'
        }}>
          High-quality wheat derivatives from our milling process • {products.length} products available
        </p>
      </div>

      {/* Product Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(1, 1fr)',
        gap: '1.5rem'
      }}>
        {/* Responsive grid styles */}
        <style>{`
          @media (min-width: 640px) {
            .product-grid {
              grid-template-columns: repeat(2, 1fr) !important;
            }
          }
          @media (min-width: 1024px) {
            .product-grid {
              grid-template-columns: repeat(3, 1fr) !important;
            }
          }
          @media (min-width: 1280px) {
            .product-grid {
              grid-template-columns: repeat(4, 1fr) !important;
            }
          }
        `}</style>
        
        <div className="product-grid" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(1, 1fr)',
          gap: '1.5rem'
        }}>
          {products.map((product) => (
            <div
              key={product._id}
              style={{
                backgroundColor: 'white',
                borderRadius: '0.75rem',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
                overflow: 'hidden',
                border: '1px solid #f3f4f6',
                display: 'flex',
                flexDirection: 'column',
                transition: 'box-shadow 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)';
              }}
            >
              {/* Image Section */}
              <div style={{
                position: 'relative',
                height: '12rem',
                backgroundColor: '#e5e7eb',
                overflow: 'hidden'
              }}>
                <img
                  src={getProductImage(product.category, product.name)}
                  alt={product.name}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover'
                  }}
                  loading="lazy"
                />
                {/* Category Badge */}
                <div style={{
                  position: 'absolute',
                  top: '0.75rem',
                  left: '0.75rem'
                }}>
                  <span style={{
                    padding: '0.25rem 0.75rem',
                    fontSize: '0.75rem',
                    fontWeight: '600',
                    borderRadius: '9999px',
                    backgroundColor: 'rgba(255, 255, 255, 0.9)',
                    backdropFilter: 'blur(4px)',
                    color: '#1f2937',
                    boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)'
                  }}>
                    {product.category}
                  </span>
                </div>
                {/* Active Status */}
                <div style={{
                  position: 'absolute',
                  top: '0.75rem',
                  right: '0.75rem'
                }}>
                  <span style={{
                    padding: '0.25rem 0.75rem',
                    fontSize: '0.75rem',
                    fontWeight: '600',
                    borderRadius: '9999px',
                    backgroundColor: product.isActive ? '#dcfce7' : '#fee2e2',
                    color: product.isActive ? '#166534' : '#991b1b'
                  }}>
                    {product.isActive ? 'Active' : 'Inactive'}
                  </span>
                </div>
              </div>

              {/* Content Section */}
              <div style={{
                padding: '1.25rem',
                flex: '1',
                display: 'flex',
                flexDirection: 'column'
              }}>
                <h2 style={{
                  fontSize: '1.25rem',
                  fontWeight: 'bold',
                  color: '#1f2937',
                  marginBottom: '0.25rem'
                }}>
                  {product.name}
                </h2>
                
                <p style={{
                  color: '#4b5563',
                  fontSize: '0.875rem',
                  marginBottom: '1rem',
                  display: '-webkit-box',
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: 'vertical',
                  overflow: 'hidden',
                  lineHeight: '1.5'
                }}>
                  {product.description}
                </p>

                {/* Price & Unit */}
                <div style={{
                  display: 'flex',
                  alignItems: 'baseline',
                  justifyContent: 'space-between',
                  marginBottom: '1rem'
                }}>
                  <div>
                    <span style={{
                      fontSize: '1.5rem',
                      fontWeight: 'bold',
                      color: '#b45309'
                    }}>
                      {formatPrice(product.standardPricePerKg)}
                    </span>
                    <span style={{
                      color: '#6b7280',
                      fontSize: '0.875rem',
                      marginLeft: '0.25rem'
                    }}>
                      /{product.unit}
                    </span>
                  </div>
                  <span style={{
                    fontSize: '0.75rem',
                    color: '#9ca3af',
                    backgroundColor: '#f3f4f6',
                    padding: '0.25rem 0.5rem',
                    borderRadius: '0.25rem'
                  }}>
                    {product.unit}
                  </span>
                </div>

                {/* Metadata Footer */}
                <div style={{
                  marginTop: 'auto',
                  paddingTop: '1rem',
                  borderTop: '1px solid #f3f4f6',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  fontSize: '0.75rem',
                  color: '#9ca3af'
                }}>
                  <span title={`Created: ${formatDate(product.createdAt)}`}>
                    🗓️ {formatDate(product.createdAt)}
                  </span>
                  <span style={{
                    fontFamily: 'monospace'
                  }}>
                    ID: {product._id.slice(-6)}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Cursor / Pagination info */}
      <div>
       {data?.pages.map((dt, i) =>
        <div key={i}>
          {dt.data.map((p) => (
            <p style={{color:"black"}}>{p.name}</p>
          ))}
        </div>
       )}
      </div>
      
       <div ref={loaderRef} style={{
        marginTop: '1rem',
        textAlign: 'center',
        color: '#6b7280',
        height:40
      }}>
        {isFetchingNextPage
          ? 'Loading more products...'
          : hasNextPage
            ? 'Scroll down to load more'
            : 'No more products to load'}
      </div>
    </div>
  );
};

export default WheatProductGrid;