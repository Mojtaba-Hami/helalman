import React from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MapPin, Phone, Clock, Heart, Building2, Users } from "lucide-react";

export default function BranchCard({ branch, compact = false }) {
    const handleCall = (phoneNumber) => {
        window.location.href = `tel:${phoneNumber}`;
    };

    if (compact) {
        return (
            <Card className="border-gray-200 hover:border-red-300 hover:bg-red-50/50 transition-all duration-200 rounded-lg">
                <CardContent className="p-3">
                    <div className="flex items-center justify-between gap-3">
                        <div className="flex-1 min-w-0">
                            <h4 className="font-bold text-gray-800 text-base mb-1 line-clamp-1">{branch.name}</h4>
                            <div className="flex items-center gap-1.5 text-sm text-gray-600 mb-2">
                                <MapPin className="w-3.5 h-3.5" />
                                <span>{branch.city}</span>
                            </div>
                            {branch.phone && (
                                <Button
                                    variant="link"
                                    size="sm"
                                    onClick={() => handleCall(branch.phone)}
                                    className="p-0 h-auto text-red-600 hover:text-red-700 font-semibold text-sm"
                                >
                                    <Phone className="w-3.5 h-3.5 ml-1" />
                                    {branch.phone}
                                </Button>
                            )}
                        </div>
                        <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0">
                            <Heart className="w-5 h-5 text-red-600" />
                        </div>
                    </div>
                </CardContent>
            </Card>
        );
    }

    return (
        <Card className="border-gray-200 hover:border-red-400 hover:shadow-xl transition-all duration-300 rounded-xl bg-white">
            <CardContent className="p-4 sm:p-5">
                <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-red-600 rounded-xl flex items-center justify-center flex-shrink-0 shadow-md">
                        <Heart className="w-6 h-6 text-white" />
                    </div>
                    
                    <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2 mb-2">
                            <h3 className="font-extrabold text-gray-900 text-lg leading-tight">{branch.name}</h3>
                            <Badge variant="secondary" className="bg-red-100 text-red-800 font-bold text-xs flex-shrink-0">
                                {branch.province}
                            </Badge>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-2 mb-4 text-sm font-medium text-gray-600">
                            <div className="flex items-center gap-2">
                                <Building2 className="w-4 h-4 text-gray-400" />
                                <span>{branch.city}</span>
                            </div>
                            
                            {branch.working_hours && (
                                <div className="flex items-center gap-2">
                                    <Clock className="w-4 h-4 text-gray-400" />
                                    <span>{branch.working_hours}</span>
                                </div>
                            )}
                        </div>

                        {branch.address && (
                            <div className="flex items-start gap-2.5 text-gray-700 mb-4">
                                <MapPin className="w-4 h-4 mt-1 flex-shrink-0 text-gray-400" />
                                <p className="text-sm leading-relaxed">{branch.address}</p>
                            </div>
                        )}

                        {branch.services && branch.services.length > 0 && (
                            <div className="mb-4">
                                <p className="text-sm font-bold text-gray-800 mb-2">خدمات:</p>
                                <div className="flex flex-wrap gap-2">
                                    {branch.services.map((service, index) => (
                                        <Badge key={index} variant="outline" className="text-xs font-semibold border-red-200 bg-red-50 text-red-700">
                                            {service}
                                        </Badge>
                                    ))}
                                </div>
                            </div>
                        )}

                        <div className="flex flex-wrap gap-2 pt-2 border-t border-gray-100">
                            {branch.phone && (
                                <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => handleCall(branch.phone)}
                                    className="flex-grow sm:flex-grow-0 flex items-center gap-1.5 border-red-300 text-red-700 hover:bg-red-100 font-bold"
                                >
                                    <Phone className="w-4 h-4" />
                                    تماس
                                </Button>
                            )}
                            
                            {branch.emergency_phone && (
                                <Button
                                    size="sm"
                                    onClick={() => handleCall(branch.emergency_phone)}
                                    className="flex-grow sm:flex-grow-0 flex items-center gap-1.5 bg-red-600 hover:bg-red-700 text-white font-bold"
                                >
                                    <Phone className="w-4 h-4 animate-pulse" />
                                    تماس اضطراری
                                </Button>
                            )}
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}