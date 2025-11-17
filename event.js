var events = [
            {
                id: 1,
                title: "Summer Music Festival 2024",
                date: "July 15, 2024 • 6:00 PM",
                location: "Central Park, New York",
                price: 75,
                category: "music",
                image: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=600&h=400&fit=crop",
                description: "Join us for an unforgettable evening of live music featuring top artists from around the world. Experience amazing performances under the stars.",
                featured: true
            },
            {
                id: 2,
                title: "Tech Innovation Summit",
                date: "August 20, 2024 • 9:00 AM",
                location: "Convention Center, San Francisco",
                price: 299,
                category: "conference",
                image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&h=400&fit=crop",
                description: "Connect with industry leaders and explore the latest in technology and innovation. Network with professionals and gain valuable insights.",
                featured: false
            },
            {
                id: 3,
                title: "Photography Workshop",
                date: "June 30, 2024 • 2:00 PM",
                location: "Studio 54, Los Angeles",
                price: 129,
                category: "workshop",
                image: "https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=600&h=400&fit=crop",
                description: "Learn professional photography techniques from award-winning photographers. Hands-on sessions with personalized feedback.",
                featured: false
            },
            {
                id: 4,
                title: "Championship Basketball Game",
                date: "July 5, 2024 • 7:30 PM",
                location: "Madison Square Garden, New York",
                price: 150,
                category: "sports",
                image: "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=600&h=400&fit=crop",
                description: "Watch the season's most anticipated basketball game live. Premium seats with exclusive access to pre-game activities.",
                featured: true
            },
            {
                id: 5,
                title: "Broadway Musical: Starlight",
                date: "August 12, 2024 • 8:00 PM",
                location: "Broadway Theater, New York",
                price: 199,
                category: "arts",
                image: "https://images.unsplash.com/photo-1503095396549-807759245b35?w=600&h=400&fit=crop",
                description: "Experience the magic of Broadway with this award-winning musical. A spectacular show that will captivate audiences of all ages.",
                featured: false
            },
            {
                id: 6,
                title: "Jazz Night Under The Stars",
                date: "July 22, 2024 • 7:00 PM",
                location: "Lakeside Amphitheater, Chicago",
                price: 65,
                category: "music",
                image: "https://images.unsplash.com/photo-1415201364774-f6f0bb35f28f?w=600&h=400&fit=crop",
                description: "Enjoy smooth jazz performances by renowned artists in an intimate outdoor setting. Bring a blanket and relax under the stars.",
                featured: false
            }
        ];

        var currentEvent = null;
        var ticketCount = 1;
        var currentFilter = 'all';

        function renderEvents(filter) {
            var grid = document.getElementById('eventsGrid');
            var filteredEvents = filter === 'all' ? events : events.filter(function(e) { return e.category === filter; });
            
            var html = '';
            for (var i = 0; i < filteredEvents.length; i++) {
                var event = filteredEvents[i];
                html += '<div class="event-card" onclick="openModal(' + event.id + ')">' +
                    (event.featured ? '<div class="featured-badge">Featured</div>' : '') +
                    '<img src="' + event.image + '" alt="' + event.title + '" class="event-image">' +
                    '<div class="event-content">' +
                        '<span class="event-date">' + event.date + '</span>' +
                        '<h3 class="event-title">' + event.title + '</h3>' +
                        '<div class="event-location">📍 ' + event.location + '</div>' +
                        '<div class="event-footer">' +
                            '<span class="event-price">$' + event.price + '</span>' +
                            '<button class="event-btn" onclick="event.stopPropagation(); openModal(' + event.id + ')">Get Tickets</button>' +
                        '</div>' +
                    '</div>' +
                '</div>';
            }
            grid.innerHTML = html;
        }

        function filterEvents(category) {
            currentFilter = category;
            renderEvents(category);
            
            var buttons = document.querySelectorAll('.filter-btn');
            for (var i = 0; i < buttons.length; i++) {
                buttons[i].classList.remove('active');
            }
            event.target.classList.add('active');
        }

        function searchEvents() {
            var searchTerm = document.getElementById('searchInput').value.toLowerCase();
            var grid = document.getElementById('eventsGrid');
            
            var filtered = events.filter(function(event) {
                return event.title.toLowerCase().includes(searchTerm) ||
                       event.location.toLowerCase().includes(searchTerm) ||
                       event.category.toLowerCase().includes(searchTerm);
            });

            var html = '';
            for (var i = 0; i < filtered.length; i++) {
                var event = filtered[i];
                html += '<div class="event-card" onclick="openModal(' + event.id + ')">' +
                    (event.featured ? '<div class="featured-badge">Featured</div>' : '') +
                    '<img src="' + event.image + '" alt="' + event.title + '" class="event-image">' +
                    '<div class="event-content">' +
                        '<span class="event-date">' + event.date + '</span>' +
                        '<h3 class="event-title">' + event.title + '</h3>' +
                        '<div class="event-location">📍 ' + event.location + '</div>' +
                        '<div class="event-footer">' +
                            '<span class="event-price">$' + event.price + '</span>' +
                            '<button class="event-btn">Get Tickets</button>' +
                        '</div>' +
                    '</div>' +
                '</div>';
            }
            grid.innerHTML = html || '<p style="text-align: center; color: var(--gray);">No events found</p>';
        }

        function openModal(eventId) {
            for (var i = 0; i < events.length; i++) {
                if (events[i].id === eventId) {
                    currentEvent = events[i];
                    break;
                }
            }
            
            ticketCount = 1;
            
            document.getElementById('modalTitle').textContent = currentEvent.title;
            document.getElementById('modalImage').src = currentEvent.image;
            document.getElementById('modalDate').textContent = currentEvent.date;
            document.getElementById('modalLocation').textContent = currentEvent.location;
            document.getElementById('modalDescription').textContent = currentEvent.description;
            document.getElementById('ticketCount').textContent = ticketCount;
            document.getElementById('totalPrice').textContent = '$' + currentEvent.price;
            
            document.getElementById('eventModal').classList.add('active');
        }

        function closeModal() {
            document.getElementById('eventModal').classList.remove('active');
        }

        function increaseTickets() {
            if (ticketCount < 10) {
                ticketCount++;
                updateTicketDisplay();
            }
        }

        function decreaseTickets() {
            if (ticketCount > 1) {
                ticketCount--;
                updateTicketDisplay();
            }
        }

        function updateTicketDisplay() {
            document.getElementById('ticketCount').textContent = ticketCount;
            var total = currentEvent.price * ticketCount;
            document.getElementById('totalPrice').textContent = '$' + total;
        }

        function registerForEvent() {
            closeModal();
            
            var successMsg = document.getElementById('successMessage');
            successMsg.classList.add('active');
            
            setTimeout(function() {
                successMsg.classList.remove('active');
            }, 3000);
        }

        window.onclick = function(event) {
            var modal = document.getElementById('eventModal');
            if (event.target === modal) {
                closeModal();
            }
        };

        renderEvents('all');