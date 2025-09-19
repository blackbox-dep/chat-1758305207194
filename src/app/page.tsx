"use client"
import React, { useState, useEffect } from 'react';
import { Button } from "/components/ui/button";
import { Input } from "/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "/components/ui/avatar";

interface RideOption {
  id: string;
  name: string;
  description: string;
  price: number;
  estimatedTime: string;
  capacity: number;
}

interface Driver {
  id: string;
  name: string;
  rating: number;
  vehicle: string;
  licensePlate: string;
  photoUrl: string;
  eta: string;
}

const UberApp: React.FC = () => {
  const [currentStep, setCurrentStep] = useState<'booking' | 'selecting' | 'confirmed' | 'tracking'>('booking');
  const [pickupLocation, setPickupLocation] = useState('');
  const [destination, setDestination] = useState('');
  const [selectedRide, setSelectedRide] = useState<RideOption | null>(null);
  const [driver, setDriver] = useState<Driver | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const rideOptions: RideOption[] = [
    {
      id: 'economy',
      name: 'UberX',
      description: 'Affordable, everyday rides',
      price: 12.45,
      estimatedTime: '3-5 min',
      capacity: 4
    },
    {
      id: 'comfort',
      name: 'Uber Comfort',
      description: 'Newer cars with extra legroom',
      price: 16.80,
      estimatedTime: '4-7 min',
      capacity: 4
    },
    {
      id: 'premium',
      name: 'Uber Black',
      description: 'Premium rides in luxury vehicles',
      price: 24.90,
      estimatedTime: '5-8 min',
      capacity: 4
    },
    {
      id: 'xl',
      name: 'UberXL',
      description: 'Larger rides for up to 6 passengers',
      price: 18.75,
      estimatedTime: '4-6 min',
      capacity: 6
    }
  ];

  const mockDriver: Driver = {
    id: '1',
    name: 'Michael Johnson',
    rating: 4.9,
    vehicle: 'Toyota Camry',
    licensePlate: 'ABC-123',
    photoUrl: 'undefined/100x100?prompt=Professional male driver headshot wearing casual shirt&id=1119eb1f-ca53-49f1-8839-945a66b8d85a&customer_id=cus_SJP9N0JqqPvQNn',
    eta: '3 min'
  };

  const handleLocationSearch = () => {
    if (pickupLocation && destination) {
      setCurrentStep('selecting');
    }
  };

  const handleRideSelection = (ride: RideOption) => {
    setSelectedRide(ride);
    setIsLoading(true);
    
    setTimeout(() => {
      setIsLoading(false);
      setDriver(mockDriver);
      setCurrentStep('confirmed');
    }, 2000);
  };

  const handleConfirmRide = () => {
    setCurrentStep('tracking');
  };

  const handleCancelRide = () => {
    setCurrentStep('booking');
    setSelectedRide(null);
    setDriver(null);
    setPickupLocation('');
    setDestination('');
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-primary text-primary-foreground p-4 shadow-lg">
        <div className="max-w-md mx-auto">
          <h1 className="text-xl font-bold">RideShare</h1>
        </div>
      </div>

      {/* Map Area */}
      <div className="relative h-80 bg-muted">
        <img 
          src="undefined/800x320?prompt=Urban city map view with streets and buildings from aerial perspective&id=1119eb1f-ca53-49f1-8839-945a66b8d85a&customer_id=cus_SJP9N0JqqPvQNn" 
          alt="Interactive city map showing streets and current location for ride booking"
          className="w-full h-full object-cover"
        />
        
        {/* Map Overlays */}
        <div className="absolute top-4 left-4 bg-background/90 backdrop-blur-sm rounded-lg p-2">
          <span className="text-sm font-medium">📍 Current Location</span>
        </div>
        
        {currentStep === 'tracking' && driver && (
          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-background/90 backdrop-blur-sm rounded-lg p-2">
            <span className="text-sm font-medium">🚗 Driver arriving in {driver.eta}</span>
          </div>
        )}
      </div>

      {/* Content Area */}
      <div className="max-w-md mx-auto bg-background">
        {currentStep === 'booking' && (
          <div className="p-4 space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Where to?</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Pickup Location</label>
                  <Input
                    placeholder="Enter pickup location"
                    value={pickupLocation}
                    onChange={(e) => setPickupLocation(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Destination</label>
                  <Input
                    placeholder="Where are you going?"
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                  />
                </div>
                <Button 
                  className="w-full" 
                  onClick={handleLocationSearch}
                  disabled={!pickupLocation || !destination}
                >
                  Find Rides
                </Button>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <div className="grid grid-cols-2 gap-3">
              <Card className="cursor-pointer hover:bg-accent transition-colors">
                <CardContent className="p-4 text-center">
                  <div className="text-2xl mb-2">🏠</div>
                  <span className="text-sm font-medium">Home</span>
                </CardContent>
              </Card>
              <Card className="cursor-pointer hover:bg-accent transition-colors">
                <CardContent className="p-4 text-center">
                  <div className="text-2xl mb-2">💼</div>
                  <span className="text-sm font-medium">Work</span>
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        {currentStep === 'selecting' && (
          <div className="p-4">
            <div className="mb-4">
              <h2 className="text-lg font-bold">Choose a ride</h2>
              <p className="text-sm text-muted-foreground">
                {pickupLocation} → {destination}
              </p>
            </div>
            
            <div className="space-y-3">
              {rideOptions.map((ride) => (
                <Card 
                  key={ride.id} 
                  className="cursor-pointer hover:bg-accent transition-colors"
                  onClick={() => handleRideSelection(ride)}
                >
                  <CardContent className="p-4">
                    <div className="flex justify-between items-center">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-semibold">{ride.name}</span>
                          <span className="text-xs bg-muted px-2 py-1 rounded-full">
                            {ride.capacity} seats
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground mb-1">
                          {ride.description}
                        </p>
                        <span className="text-xs text-muted-foreground">
                          {ride.estimatedTime} away
                        </span>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-bold">
                          ${ride.price.toFixed(2)}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
            
            <Button variant="outline" className="w-full mt-4" onClick={() => setCurrentStep('booking')}>
              Back
            </Button>
          </div>
        )}

        {currentStep === 'confirmed' && selectedRide && driver && (
          <div className="p-4">
            {isLoading ? (
              <Card>
                <CardContent className="p-6 text-center">
                  <div className="animate-spin w-8 h-8 border-2 border-primary border-t-transparent rounded-full mx-auto mb-4"></div>
                  <p>Finding your driver...</p>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-center">Driver Found!</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center gap-4">
                      <Avatar className="w-16 h-16">
                        <AvatarImage src={driver.photoUrl} />
                        <AvatarFallback>{driver.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <h3 className="font-semibold">{driver.name}</h3>
                        <p className="text-sm text-muted-foreground">⭐ {driver.rating}</p>
                        <p className="text-sm text-muted-foreground">
                          {driver.vehicle} • {driver.licensePlate}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold">{driver.eta}</p>
                        <p className="text-xs text-muted-foreground">away</p>
                      </div>
                    </div>
                    
                    <div className="border-t pt-4">
                      <div className="flex justify-between mb-2">
                        <span className="font-medium">{selectedRide.name}</span>
                        <span className="font-bold">${selectedRide.price.toFixed(2)}</span>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {pickupLocation} → {destination}
                      </p>
                    </div>
                  </CardContent>
                </Card>

                <div className="flex gap-3">
                  <Button variant="outline" className="flex-1" onClick={handleCancelRide}>
                    Cancel
                  </Button>
                  <Button className="flex-1" onClick={handleConfirmRide}>
                    Track Ride
                  </Button>
                </div>
              </div>
            )}
          </div>
        )}

        {currentStep === 'tracking' && driver && selectedRide && (
          <div className="p-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-center">Your ride is on the way</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary mb-2">{driver.eta}</div>
                  <p className="text-muted-foreground">Estimated arrival</p>
                </div>
                
                <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                  <div className="flex items-center gap-3">
                    <Avatar>
                      <AvatarImage src={driver.photoUrl} />
                      <AvatarFallback>{driver.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-semibold">{driver.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {driver.vehicle} • {driver.licensePlate}
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline">📞</Button>
                    <Button size="sm" variant="outline">💬</Button>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-primary"></div>
                    <span className="text-sm">{pickupLocation}</span>
                  </div>
                  <div className="ml-1.5 border-l-2 border-dashed border-muted-foreground h-4"></div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-destructive"></div>
                    <span className="text-sm">{destination}</span>
                  </div>
                </div>

                <div className="flex justify-between pt-3 border-t">
                  <span className="font-medium">Total Fare</span>
                  <span className="font-bold">${selectedRide.price.toFixed(2)}</span>
                </div>
              </CardContent>
            </Card>

            <Button variant="destructive" className="w-full mt-4" onClick={handleCancelRide}>
              Cancel Ride
            </Button>
          </div>
        )}
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-background border-t">
        <div className="max-w-md mx-auto px-4 py-2">
          <div className="flex justify-around">
            <Button variant="ghost" className="flex-1 flex-col gap-1 h-auto py-2">
              <span className="text-lg">🏠</span>
              <span className="text-xs">Home</span>
            </Button>
            <Button variant="ghost" className="flex-1 flex-col gap-1 h-auto py-2">
              <span className="text-lg">🕒</span>
              <span className="text-xs">Activity</span>
            </Button>
            <Button variant="ghost" className="flex-1 flex-col gap-1 h-auto py-2">
              <span className="text-lg">💰</span>
              <span className="text-xs">Wallet</span>
            </Button>
            <Button variant="ghost" className="flex-1 flex-col gap-1 h-auto py-2">
              <span className="text-lg">👤</span>
              <span className="text-xs">Account</span>
            </Button>
          </div>
        </div>
      </div>

      {/* Bottom padding to account for fixed navigation */}
      <div className="h-20"></div>
    </div>
  );
};

export default UberApp;
