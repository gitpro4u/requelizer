import { useState, useEffect, useRef } from "react";
import { Star } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface Review {
  id: number;
  name: string;
  location: string;
  rating: number;
  review: string;
  product: string;
  avatar: string;
  initials: string;
}

const reviews: Review[] = [
  {
    id: 1,
    name: "Priya Sharma",
    location: "Mumbai, Maharashtra",
    rating: 5,
    review: "Absolutely love the face wash! My skin feels so clean and fresh. The moisturizer is perfect for our humid weather. Best skincare purchase I've made this year!",
    product: "Face Wash & Moisturizer",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Priya",
    initials: "PS",
  },
  {
    id: 2,
    name: "Arjun Patel",
    location: "Ahmedabad, Gujarat",
    rating: 5,
    review: "Made specifically for Indian skin - finally! No more dryness or irritation. The natural ingredients make all the difference. Highly recommend to everyone.",
    product: "Face Wash",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Arjun",
    initials: "AP",
  },
  {
    id: 3,
    name: "Ananya Reddy",
    location: "Hyderabad, Telangana",
    rating: 5,
    review: "Premium quality at an affordable price. The moisturizer absorbs quickly and doesn't feel greasy. My skin has never looked better!",
    product: "Moisturizer",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Ananya",
    initials: "AR",
  },
  {
    id: 4,
    name: "Rahul Kumar",
    location: "Delhi, NCR",
    rating: 5,
    review: "Been using for 3 months now. My acne has reduced significantly and my skin tone is more even. Worth every rupee!",
    product: "Face Wash",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Rahul",
    initials: "RK",
  },
  {
    id: 5,
    name: "Sneha Menon",
    location: "Bangalore, Karnataka",
    rating: 5,
    review: "The best skincare routine I've tried. Gentle yet effective. My sensitive skin loves it! The packaging is also so elegant.",
    product: "Face Wash & Moisturizer",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sneha",
    initials: "SM",
  },
  {
    id: 6,
    name: "Vikram Singh",
    location: "Pune, Maharashtra",
    rating: 4,
    review: "Great products! The face wash is perfect for daily use. Only wish the moisturizer came in a larger size. Overall very satisfied!",
    product: "Face Wash",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Vikram",
    initials: "VS",
  },
  {
    id: 7,
    name: "Meera Joshi",
    location: "Jaipur, Rajasthan",
    rating: 5,
    review: "My go-to skincare now! The natural ingredients are perfect for my skin. No breakouts, no irritation - just glowing, healthy skin.",
    product: "Moisturizer",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Meera",
    initials: "MJ",
  },
  {
    id: 8,
    name: "Aditya Nair",
    location: "Chennai, Tamil Nadu",
    rating: 5,
    review: "Perfect for Indian weather! Doesn't make my face oily and keeps it hydrated all day. The quality is exceptional. Will definitely repurchase!",
    product: "Face Wash & Moisturizer",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Aditya",
    initials: "AN",
  },
];

const Reviews = () => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const scrollContainer = scrollContainerRef.current;
    if (!scrollContainer) return;

    let animationFrameId: number;
    let scrollAmount = 0;
    const scrollSpeed = 0.8; // pixels per frame
    const singleSetWidth = scrollContainer.scrollWidth / 3; // Since we have 3 sets of reviews

    const scroll = () => {
      if (!isPaused) {
        scrollAmount += scrollSpeed;
        scrollContainer.scrollLeft = scrollAmount;

        // Reset scroll position seamlessly when we've scrolled one full set
        if (scrollAmount >= singleSetWidth) {
          scrollAmount = 0;
          scrollContainer.scrollLeft = 0;
        }
      }

      animationFrameId = requestAnimationFrame(scroll);
    };

    animationFrameId = requestAnimationFrame(scroll);

    return () => {
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
    };
  }, [isPaused]);

  // Duplicate reviews for seamless loop
  const duplicatedReviews = [...reviews, ...reviews, ...reviews];

  return (
    <section id="reviews" className="py-24 md:py-32 bg-secondary/20">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-xs font-sans tracking-[0.3em] uppercase text-muted-foreground mb-4">
            Customer Love
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-light mb-4">
            What Our Customers Say
          </h2>
          <p className="font-sans text-muted-foreground max-w-2xl mx-auto">
            Join thousands of satisfied customers who trust Requelizer for their skincare needs
          </p>
        </div>

        {/* Reviews Carousel */}
        <div
          ref={scrollContainerRef}
          className="overflow-x-auto hide-scrollbar cursor-grab active:cursor-grabbing"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="flex gap-6" style={{ width: "max-content" }}>
            {duplicatedReviews.map((review, index) => (
              <div
                key={`${review.id}-${index}`}
                className="flex-shrink-0 w-[380px] md:w-[400px] bg-background rounded-xl p-6 md:p-8 border border-border/50 hover:border-border hover:shadow-lg transition-all duration-300"
              >
                {/* Rating */}
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < review.rating
                          ? "fill-amber-500 text-amber-500"
                          : "text-muted-foreground/30"
                      }`}
                    />
                  ))}
                  <span className="ml-2 text-sm font-sans text-muted-foreground">
                    {review.rating}.0
                  </span>
                </div>

                {/* Review Text */}
                <p className="font-sans text-muted-foreground leading-relaxed mb-6 text-sm md:text-base">
                  "{review.review}"
                </p>

                {/* Product Badge */}
                <div className="mb-6">
                  <span className="inline-block text-xs font-sans px-3 py-1 bg-secondary rounded-full text-secondary-foreground">
                    {review.product}
                  </span>
                </div>

                {/* Customer Info */}
                <div className="flex items-center gap-4">
                  <Avatar className="w-12 h-12 border-2 border-border">
                    <AvatarImage src={review.avatar} alt={review.name} loading="lazy" />
                    <AvatarFallback className="bg-primary text-primary-foreground font-sans font-medium">
                      {review.initials}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h4 className="font-serif text-lg font-medium mb-1">{review.name}</h4>
                    <p className="text-sm font-sans text-muted-foreground">{review.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="text-center mt-8">
          <p className="text-xs font-sans text-muted-foreground">
            Hover to pause • Scroll to see more reviews
          </p>
        </div>
      </div>
    </section>
  );
};

export default Reviews;

