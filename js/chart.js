 (function() {
      // make sure DOM is fully loaded
      document.addEventListener('DOMContentLoaded', function() {
        const ctx = document.getElementById('analyticsChart').getContext('2d');
        
        // gradient for line fill (optional)
        const gradient = ctx.createLinearGradient(0, 0, 0, 280);
        gradient.addColorStop(0, '#2563eb20');
        gradient.addColorStop(1, '#2563eb01');

        new Chart(ctx, {
          type: 'line',
          data: {
            labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
            datasets: [
              {
                label: ' Active users',
                data: [4200, 5100, 4800, 6200, 7300, 8100, 7600],
                borderColor: '#2563eb',
                backgroundColor: gradient,
                tension: 0.2,
                fill: true,
                pointBackgroundColor: '#2563eb',
                pointBorderColor: 'white',
                pointBorderWidth: 2,
                pointRadius: 4,
                pointHoverRadius: 6,
                borderWidth: 3,
              },
              {
                label: ' New signups',
                data: [1100, 1300, 1450, 1200, 1900, 2250, 2100],
                borderColor: '#f97316',
                backgroundColor: 'transparent',
                borderDash: [5, 3],
                tension: 0.2,
                borderWidth: 2,
                pointRadius: 3,
                pointHoverRadius: 5,
                pointBackgroundColor: '#f97316',
              }
            ]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: {
                display: true,
                position: 'top',
                align: 'end',
                labels: {
                  usePointStyle: true,
                  boxWidth: 8,
                  boxHeight: 8,
                  color: '#334155',
                  font: { weight: '500', size: 12 }
                }
              },
              tooltip: {
                backgroundColor: '#0f172a',
                titleColor: '#f1f5f9',
                bodyColor: '#cbd5e1',
                cornerRadius: 8,
              }
            },
            scales: {
              y: {
                beginAtZero: true,
                grid: { color: '#e2e8f0', drawBorder: false },
                ticks: { callback: (val) => val.toLocaleString() }
              },
              x: {
                grid: { display: false }
              }
            }
          }
        });
      });
    })();