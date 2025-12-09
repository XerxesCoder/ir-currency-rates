"use client";

import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const CurrencyGoldTable = ({ data }) => {
  if (!data) return;
  return (
    <Card className="w-full max-w-6xl mx-auto shadow-lg">
      <CardHeader>
        <CardTitle className="text-2xl text-center">
          آخرین به‌روزرسانی: {data?.currency?.update}
        </CardTitle>
      </CardHeader>

      <CardContent>
        <Tabs defaultValue="currency" className="w-full" dir="rtl">
          <TabsList className="grid w-full grid-cols-2 ">
            <TabsTrigger value="currency"> نرخ ارز</TabsTrigger>
            <TabsTrigger value="gold"> قیمت طلا</TabsTrigger>
          </TabsList>

          {/* Currency Tab */}
          <TabsContent value="currency" className="mt-6" dir="rtl">
            <div className="rounded-lg border border-gray-200 overflow-hidden">
              <Table>
                <TableHeader className="bg-blue-50">
                  <TableRow className="hover:bg-blue-50">
                    <TableHead className=" font-semibold text-blue-700 w-1/4">
                      ارز
                    </TableHead>

                    <TableHead className=" font-semibold text-blue-700 w-1/4">
                      قیمت فروش
                    </TableHead>
                    <TableHead className=" font-semibold text-blue-700 w-1/4">
                      قیمت خرید
                    </TableHead>
                    <TableHead className=" font-semibold text-blue-700 w-1/4">
                      تغییرات
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {data?.currency?.data?.map((item, index) => (
                    <TableRow key={index}>
                      <TableCell className="font-medium  ">
                        {item.currency || "—"}
                      </TableCell>

                      <TableCell className=" text-red-600 font-medium">
                        {item.sell ? item.sell : "—"}
                      </TableCell>
                      <TableCell className=" text-lime-800 font-medium">
                        {item.buy ? item.buy : "—"}
                      </TableCell>
                      <TableCell>{item.change}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </TabsContent>

          {/* Gold Tab */}
          <TabsContent value="gold" className="mt-6" dir="rtl">
            <div className="rounded-lg border border-amber-100 overflow-hidden">
              <Table>
                <TableHeader className="bg-amber-50">
                  <TableRow className="hover:bg-amber-50">
                    <TableHead className=" font-semibold text-amber-700 w-2/5">
                      نوع طلا
                    </TableHead>
                    <TableHead className=" font-semibold text-amber-700 w-1/5">
                      نرخ
                    </TableHead>
                    <TableHead className=" font-semibold text-amber-700 w-1/5">
                      تغییرات
                    </TableHead>
                    <TableHead className=" font-semibold text-amber-700 w-1/5">
                      نرخ واقعی
                    </TableHead>
                    <TableHead className=" font-semibold text-amber-700 w-1/5">
                      حباب
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {data?.gold?.data?.map((item, index) => {
                    const buyPrice =
                      index <= 6
                        ? item.buy.slice(0, -4)
                        : `$ ${item.buy.split("$")[0]}`;
                    const buyPriceDecimal =
                      index <= 6 ? item.buy.slice(-4) : item.buy.split("$")[1];
                    console.log(item.change);
                    return (
                      <TableRow key={index}>
                        <TableCell className="font-medium">
                          {item.currency}
                        </TableCell>

                        <TableCell className="text-amber-600 font-medium">
                          {buyPrice}
                        </TableCell>

                        <TableCell className="text-amber-600 font-medium">
                          {buyPriceDecimal}
                        </TableCell>

                        <TableCell className="text-amber-600 font-medium">
                          {item.sell || "—"}
                        </TableCell>

                        <TableCell>
                          {item.change.replace(/^(.*?)\(/, "$1 (") || "—"}
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
};

export default CurrencyGoldTable;
