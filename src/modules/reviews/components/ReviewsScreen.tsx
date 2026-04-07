"use client";

import React, { useState, useEffect } from "react";
import { Button } from "../../../shared/components/ui/Button";
import { Card } from "../../../shared/components/ui/Card";
import { Skeleton } from "../../../shared/components/ui/Skeleton";
import { Badge } from "../../../shared/components/ui/Badge";
import { useToast, useModal, useDrawer } from "../../../providers/UIProvider";
import { getReviews, replyToReview } from "../../../services/api";
import { Star, MessageSquareQuote, TrendingUp, Filter, Share2, CornerDownRight, ThumbsUp, ThumbsDown, Minus } from "lucide-react";

export const ReviewsScreen = () => {
  const toast = useToast();
  const { openModal, closeModal } = useModal();
  const { openDrawer, closeDrawer } = useDrawer();

  const [reviews, setReviews] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterRating, setFilterRating] = useState<number | "all">("all");

  useEffect(() => {
    const fetchFeedback = async () => {
      setLoading(true);
      const res = await getReviews();
      if (res.success) setReviews(res.data);
      setLoading(false);
    };
    fetchFeedback();
  }, []);

  const handleCollectFeedback = () => {
    openModal({
      title: "Collect Customer Feedback",
      content: (
        <div className="space-y-6">
          <div className="flex flex-col items-center justify-center p-6 bg-surface-hover rounded-2xl border-2 border-dashed border-border/50">
             <div className="w-32 h-32 bg-white rounded-xl p-2 mb-4 shadow-sm flex items-center justify-center border border-border">
                {/* Mock QR */}
                <div className="grid grid-cols-5 gap-1 w-full h-full opacity-80">
                   {Array.from({length: 25}).map((_, i) => (
                     <div key={i} className={`bg-text ${Math.random() > 0.5 ? 'rounded-sm' : 'opacity-0'}`} />
                   ))}
                </div>
             </div>
             <p className="text-sm font-bold text-text text-center">Scan to leave a review</p>
          </div>
          
          <div className="space-y-2">
             <label className="text-sm font-bold text-text">Direct Link</label>
             <div className="flex items-center gap-2">
               <input type="text" readOnly value="https://adruva.app/fb/8x9Q2" className="flex-1 h-12 bg-surface text-text rounded-xl border border-border px-3 text-sm focus:outline-none" />
               <Button variant="primary" className="h-12 px-4 shadow-sm font-bold shrink-0" onClick={() => toast.success("Link copied to clipboard!")}>
                 Copy
               </Button>
             </div>
          </div>
          <Button variant="outline" className="w-full font-bold h-12" onClick={() => {toast.info("Opening SMS dispatcher..."); closeModal()}}><Share2 className="w-4 h-4 mr-2" /> Share via SMS</Button>
        </div>
      )
    });
  };

  const handleStaffReply = (review: any) => {
    openDrawer({
      side: "right",
      title: "Review Resolution",
      content: (
        <div className="flex flex-col h-full bg-bg pb-6">
           <div className="p-4 bg-surface rounded-2xl border border-border space-y-3 mb-6 relative overflow-hidden">
             {review.sentiment === "Negative" && <div className="absolute top-0 left-0 w-1 h-full bg-danger" />}
             {review.sentiment === "Positive" && <div className="absolute top-0 left-0 w-1 h-full bg-success" />}
             
             <div className="flex justify-between items-start">
                <div>
                   <h3 className="font-bold text-lg text-text">{review.customerName}</h3>
                   <p className="text-xs text-text-muted">{new Date(review.date).toLocaleString()} • {review.tableInfo}</p>
                </div>
                <div className="flex text-warning">
                   {Array.from({length: 5}).map((_, i) => <Star key={i} className={`w-4 h-4 ${i < review.rating ? 'fill-warning' : 'text-border fill-transparent'}`} />)}
                </div>
             </div>
             <p className="text-text text-sm leading-relaxed italic border-l-2 border-border/50 pl-3">"{review.comment}"</p>
           </div>

           <div className="space-y-3 flex-1 flex flex-col">
              <label className="font-bold text-text flex items-center gap-2"><CornerDownRight className="w-5 h-5 text-primary" /> Official Response</label>
              {review.staffReply ? (
                   <div className="p-4 bg-primary/10 border border-primary/20 rounded-2xl">
                      <p className="text-sm text-text leading-relaxed">{review.staffReply}</p>
                   </div>
              ) : (
                <>
                   <textarea id="staff-reply-box" rows={6} placeholder="Type your official response here. This will be publicly visible and sent to the customer." className="w-full rounded-2xl border border-border bg-surface p-4 text-sm text-text outline-none focus:border-primary resize-none placeholder:text-text-muted/50" />
                   <div className="flex flex-wrap gap-2 mt-2">
                       <button className="px-3 py-1 rounded-full border border-border bg-surface text-xs font-bold text-text-muted hover:text-text hover:bg-surface-hover transition-colors" onClick={() => {(document.getElementById('staff-reply-box') as HTMLTextAreaElement).value = "Thank you for the wonderful feedback! We hope to see you again soon."}}>Template: Thank You</button>
                       <button className="px-3 py-1 rounded-full border border-border bg-surface text-xs font-bold text-text-muted hover:text-text hover:bg-surface-hover transition-colors" onClick={() => {(document.getElementById('staff-reply-box') as HTMLTextAreaElement).value = "We apologize for your experience. Please DM us your contact number so our manager can reach out immediately."}}>Template: Apology</button>
                   </div>
                </>
              )}
           </div>

           {!review.staffReply && (
              <div className="mt-auto pt-4 border-t border-border shrink-0">
                 <Button variant="primary" className="w-full h-12 font-bold" onClick={async () => {
                    const text = (document.getElementById("staff-reply-box") as HTMLTextAreaElement).value;
                    if(!text) return toast.error("Response cannot be empty");
                    
                    const res = await replyToReview(review.id, text);
                    if(res.success) {
                       setReviews(prev => prev.map(r => r.id === review.id ? { ...r, staffReply: text } : r));
                       toast.success("Response Published.");
                       closeDrawer();
                    }
                 }}>Publish Response</Button>
              </div>
           )}
        </div>
      )
    });
  };

  // Analytics Metrics
  const avgRating = reviews.length > 0 ? (reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length).toFixed(1) : "0.0";
  const positiveRev = reviews.filter(r => r.rating >= 4).length;
  const pendingReplies = reviews.filter(r => !r.staffReply).length;

  const filteredReviews = reviews.filter(r => filterRating === "all" ? true : r.rating === filterRating);

  return (
    <div className="flex flex-col h-full overflow-hidden">
       {/* HEADER */}
       <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-4 md:p-6 shrink-0 border-b border-border/50">
         <div>
            <h1 className="text-2xl font-bold text-text flex items-center gap-2"><MessageSquareQuote className="w-6 h-6 text-primary" /> Feedbacks Map</h1>
            <p className="text-sm text-text-muted mt-1">Sentiment analysis and staff-to-customer resolutions.</p>
         </div>
         <Button variant="primary" className="font-bold h-11 shrink-0" onClick={handleCollectFeedback}>
            Collect Feedback
         </Button>
       </div>

       {loading ? (
          <div className="p-4 md:px-6 space-y-6">
            <Skeleton className="h-24 w-full" />
            <div className="space-y-4"><Skeleton className="h-32" /><Skeleton className="h-32" /></div>
          </div>
       ) : (
          <div className="flex-1 overflow-y-auto bg-surface-hover/20 p-4 md:p-6 space-y-6">
             
             {/* FEEDBACK REPORTS STRIP */}
             <div className="grid grid-cols-3 gap-3 md:gap-6">
                <Card className="flex flex-col items-center justify-center p-4 py-6 border-none shadow-sm bg-gradient-to-br from-surface to-surface-hover">
                   <div className="flex items-center gap-1 text-warning mb-1">
                      <Star className="w-6 h-6 fill-warning" />
                      <span className="text-3xl font-black text-text">{avgRating}</span>
                   </div>
                   <span className="text-xs text-text-muted font-bold uppercase tracking-wider">Avg Rating</span>
                </Card>
                <Card className="flex flex-col items-center justify-center p-4 py-6 border-none shadow-sm bg-gradient-to-br from-success/5 to-success/10">
                   <div className="flex items-center gap-2 text-success mb-1">
                      <TrendingUp className="w-6 h-6" />
                      <span className="text-3xl font-black text-text">{Math.round((positiveRev / (reviews.length || 1)) * 100)}%</span>
                   </div>
                   <span className="text-xs text-text-muted font-bold uppercase tracking-wider text-center">Positive Rate</span>
                </Card>
                <Card className="flex flex-col items-center justify-center p-4 py-6 border-none shadow-sm bg-gradient-to-br from-primary/5 to-primary/10">
                   <div className="flex items-center gap-2 text-primary mb-1">
                      <MessageSquareQuote className="w-6 h-6" />
                      <span className="text-3xl font-black text-text">{pendingReplies}</span>
                   </div>
                   <span className="text-xs text-text-muted font-bold uppercase tracking-wider text-center">Pending Replies</span>
                </Card>
             </div>

             {/* FILTERS */}
             <div className="flex items-center gap-2 overflow-x-auto scrollbar-none pb-2">
                <div className="flex items-center gap-2 bg-surface border border-border rounded-xl px-3 h-10 shadow-sm shrink-0">
                   <Filter className="w-4 h-4 text-text-muted" />
                   <span className="text-sm font-bold text-text-muted pr-2 border-r border-border/50">Filter Stars</span>
                </div>
                {["all", 5, 4, 3, 2, 1].map((val) => (
                   <button 
                     key={val} 
                     onClick={() => setFilterRating(val as any)}
                     className={`flex items-center gap-1 px-4 h-10 rounded-xl font-bold text-sm transition-all border shrink-0 ${filterRating === val ? 'bg-primary text-white border-primary shadow-sm shadow-primary/20' : 'bg-surface text-text hover:bg-surface-hover border-border'}`}
                   >
                     {val === "all" ? "All Reviews" : <>{val} <Star className={`w-3.5 h-3.5 ${filterRating === val ? 'fill-white text-white' : 'fill-warning text-warning'}`} /></>}
                   </button>
                ))}
             </div>

             {/* HORIZONTAL STACK FEED (Reviews List) */}
             <div className="space-y-4 pb-20">
                {filteredReviews.map((review) => (
                   <Card key={review.id} padding="none" className="overflow-hidden border border-border bg-surface shadow-sm hover:shadow-md transition-shadow">
                      <div className="p-4 md:p-5">
                         <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4 mb-3">
                            <div className="flex items-start gap-3">
                               <div className="w-10 h-10 rounded-full bg-text/5 flex items-center justify-center font-bold text-text shrink-0">
                                  {review.customerName.charAt(0)}
                               </div>
                               <div>
                                  <h3 className="font-bold text-text text-base leading-tight">{review.customerName}</h3>
                                  <div className="flex items-center gap-2 mt-0.5 text-xs text-text-muted">
                                     <span>{review.tableInfo}</span>
                                     <span className="w-1 h-1 bg-border rounded-full" />
                                     <span>{new Date(review.date).toLocaleDateString()}</span>
                                  </div>
                               </div>
                            </div>
                            
                            <div className="flex flex-col sm:items-end gap-2">
                               <div className="flex text-warning">
                                  {Array.from({length: 5}).map((_, i) => <Star key={i} className={`w-4 h-4 ${i < review.rating ? 'fill-warning' : 'text-border fill-transparent'}`} />)}
                               </div>
                               <Badge variant={review.sentiment === "Positive" ? "success" : review.sentiment === "Negative" ? "danger" : "warning"} className="text-[10px] py-0">
                                  {review.sentiment === "Positive" && <ThumbsUp className="w-3 h-3 mr-1" />}
                                  {review.sentiment === "Negative" && <ThumbsDown className="w-3 h-3 mr-1" />}
                                  {review.sentiment === "Neutral" && <Minus className="w-3 h-3 mr-1" />}
                                  {review.sentiment} NLP
                               </Badge>
                            </div>
                         </div>
                         
                         <p className="text-sm text-text leading-relaxed tracking-wide sm:pl-13">
                            {review.comment}
                         </p>

                         {/* Response Section Layout inside Feed */}
                         <div className="mt-4 sm:pl-13">
                            {review.staffReply ? (
                               <div className="bg-primary/5 rounded-xl p-3 border border-primary/10 relative">
                                  <CornerDownRight className="w-5 h-5 text-primary/40 absolute -left-2 -top-2 bg-surface" />
                                  <div className="flex items-center gap-2 mb-1">
                                     <span className="text-[10px] font-bold uppercase tracking-wider text-primary">Store Response</span>
                                  </div>
                                  <p className="text-sm text-text-muted">{review.staffReply}</p>
                               </div>
                            ) : (
                               <Button variant="secondary" className="h-9 px-4 text-xs font-bold" onClick={() => handleStaffReply(review)}>
                                  <CornerDownRight className="w-4 h-4 mr-1.5" /> Reply to {review.customerName.split(" ")[0]}
                               </Button>
                            )}
                         </div>
                      </div>
                   </Card>
                ))}
             </div>

          </div>
       )}
    </div>
  );
};
