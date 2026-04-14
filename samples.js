const SAMPLE_MESSAGES = [
  "I'm absolutely furious! My order arrived completely broken and no one is responding to my emails. This is unacceptable!",
  "Hi, I'd like to return a jacket I bought last week. It doesn't fit and I still have the receipt.",
  "Do you have the Nike Air Max in size 10? Also wondering if there's a discount for bulk orders.",
  "Where is my package? It's been 2 weeks and the tracking hasn't updated since Tuesday.",
  "I can't log into my account. I reset my password but it still says invalid credentials.",
  "Thanks so much for the quick delivery! The product is exactly what I needed. Really happy!",
  "Buy cheap followers NOW! Limited time offer! Click here for free iPhones!!!",
  "Just wanted to ask what your store hours are and if you have a physical location near downtown."
];

document.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById('samples');
  SAMPLE_MESSAGES.forEach(msg => {
    const btn = document.createElement('button');
    btn.className = 'sample-btn';
    btn.textContent = msg.length > 50 ? msg.slice(0, 50) + '…' : msg;
    btn.title = msg;
    btn.onclick = () => {
      document.getElementById('msgInput').value = msg;
      document.getElementById('msgInput').focus();
    };
    container.appendChild(btn);
  });
});
