"use client"

import type React from "react"

import { useState, useEffect } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Skeleton } from "@/components/ui/skeleton"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  BarChart3,
  Package,
  Users,
  Heart,
  Plus,
  Edit,
  Trash2,
  Eye,
  Phone,
  MapPin,
  X,
  Camera,
  RefreshCw,
} from "lucide-react"
import type { Product, Order } from "@/types"

export default function AdminPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [orders, setOrders] = useState<Order[]>([])
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null)
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)
  const [isOrderDetailOpen, setIsOrderDetailOpen] = useState(false)
  const [isAddProductOpen, setIsAddProductOpen] = useState(false)
  const [isEditProductOpen, setIsEditProductOpen] = useState(false)
  const [isUploading, setIsUploading] = useState(false)
  const [isLoadingProducts, setIsLoadingProducts] = useState(true)
  const [isLoadingOrders, setIsLoadingOrders] = useState(true)
  const [isRefreshingProducts, setIsRefreshingProducts] = useState(false)
  const [isRefreshingOrders, setIsRefreshingOrders] = useState(false)
  const [newProduct, setNewProduct] = useState({
    name: "",
    description: "",
    images: [] as string[],
    price: "",
    category: "",
    stock: 0,
  })
  const [editProduct, setEditProduct] = useState({
    id: 0,
    name: "",
    description: "",
    images: [] as string[],
    price: "",
    category: "",
    stock: 0,
  })

  useEffect(() => {
    fetchProducts()
    fetchOrders()
  }, [])

  const fetchProducts = async (showRefresh = false) => {
    try {
      if (showRefresh) setIsRefreshingProducts(true)
      else setIsLoadingProducts(true)

      const response = await fetch("/api/products", {
        cache: "no-store",
        headers: {
          "Cache-Control": "no-cache",
        },
      })

      const result = await response.json()

      if (result.success && Array.isArray(result.data)) {
        setProducts(result.data)
      } else {
        setProducts([])
        console.error("Products API error:", result.error)
      }
    } catch (error) {
      console.error("Error fetching products:", error)
      setProducts([])
    } finally {
      setIsLoadingProducts(false)
      setIsRefreshingProducts(false)
    }
  }

  const fetchOrders = async (showRefresh = false) => {
    try {
      if (showRefresh) setIsRefreshingOrders(true)
      else setIsLoadingOrders(true)

      const response = await fetch("/api/orders", {
        cache: "no-store",
        headers: {
          "Cache-Control": "no-cache",
        },
      })

      const result = await response.json()

      if (result.success && Array.isArray(result.data)) {
        setOrders(result.data)
      } else {
        setOrders([])
        console.error("Orders API error:", result.error)
      }
    } catch (error) {
      console.error("Error fetching orders:", error)
      setOrders([])
    } finally {
      setIsLoadingOrders(false)
      setIsRefreshingOrders(false)
    }
  }

  const handleImageUpload = async (event: React.ChangeEvent<HTMLInputElement>, isEdit = false) => {
    const files = event.target.files
    if (!files || files.length === 0) return

    setIsUploading(true)
    const formData = new FormData()

    for (let i = 0; i < files.length; i++) {
      formData.append("files", files[i])
    }

    try {
      const response = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      })

      const result = await response.json()

      if (result.success && result.data) {
        if (isEdit) {
          setEditProduct({
            ...editProduct,
            images: [...editProduct.images, ...result.data],
          })
        } else {
          setNewProduct({
            ...newProduct,
            images: [...newProduct.images, ...result.data],
          })
        }
        alert(`${result.data.length} ta rasm muvaffaqiyatli yuklandi!`)
      } else {
        alert(`Xatolik: ${result.error}`)
      }
    } catch (error) {
      console.error("Image upload error:", error)
      alert("Rasm yuklashda xatolik yuz berdi!")
    } finally {
      setIsUploading(false)
    }
  }

  const removeImage = (index: number, isEdit = false) => {
    if (isEdit) {
      const updatedImages = editProduct.images.filter((_, i) => i !== index)
      setEditProduct({ ...editProduct, images: updatedImages })
    } else {
      const updatedImages = newProduct.images.filter((_, i) => i !== index)
      setNewProduct({ ...newProduct, images: updatedImages })
    }
  }

  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault()

    if (newProduct.images.length === 0) {
      alert("Kamida bitta rasm qo'shing!")
      return
    }

    try {
      const response = await fetch("/api/products", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newProduct),
      })

      const result = await response.json()

      if (result.success) {
        alert("✅ Mahsulot muvaffaqiyatli qo'shildi!")
        setIsAddProductOpen(false)
        setNewProduct({
          name: "",
          description: "",
          images: [],
          price: "",
          category: "",
          stock: 0,
        })
        fetchProducts()
      } else {
        alert(`Xatolik: ${result.error}`)
      }
    } catch (error) {
      console.error("Add product error:", error)
      alert("Xatolik yuz berdi. Iltimos qaytadan urinib ko'ring.")
    }
  }

  const handleEditProduct = (product: Product) => {
    setSelectedProduct(product)
    setEditProduct({
      id: product.id,
      name: product.name,
      description: product.description,
      images: [...product.images],
      price: product.price,
      category: product.category,
      stock: product.stock,
    })
    setIsEditProductOpen(true)
  }

  const handleUpdateProduct = async (e: React.FormEvent) => {
    e.preventDefault()

    if (editProduct.images.length === 0) {
      alert("Kamida bitta rasm qo'shing!")
      return
    }

    try {
      const response = await fetch(`/api/products/${editProduct.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(editProduct),
      })

      const result = await response.json()

      if (result.success) {
        alert("Mahsulot muvaffaqiyatli yangilandi!")
        setIsEditProductOpen(false)
        fetchProducts()
      } else {
        alert(`Xatolik: ${result.error}`)
      }
    } catch (error) {
      console.error("Update product error:", error)
      alert("Xatolik yuz berdi. Iltimos qaytadan urinib ko'ring.")
    }
  }

  const handleDeleteProduct = async (id: number) => {
    if (confirm("Bu mahsulotni o'chirishni xohlaysizmi? Bu amal qaytarilmaydi!")) {
      try {
        const response = await fetch(`/api/products/${id}`, {
          method: "DELETE",
        })

        const result = await response.json()

        if (result.success) {
          alert("Mahsulot muvaffaqiyatli o'chirildi!")
          fetchProducts()
        } else {
          alert(`Xatolik: ${result.error}`)
        }
      } catch (error) {
        console.error("Delete product error:", error)
        alert("Xatolik yuz berdi.")
      }
    }
  }

  const handleViewOrder = async (order: Order) => {
    setSelectedOrder(order)
    setIsOrderDetailOpen(true)

    if (!order.isViewed) {
      try {
        await fetch("/api/orders", {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            id: order.id,
            isViewed: true,
          }),
        })
        fetchOrders()
      } catch (error) {
        console.error("Update order error:", error)
      }
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Yangi":
        return "bg-blue-100 text-blue-800"
      case "Jarayonda":
        return "bg-yellow-100 text-yellow-800"
      case "Tayyor":
        return "bg-green-100 text-green-800"
      case "Yetkazildi":
        return "bg-gray-100 text-gray-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const unviewedOrdersCount = orders.filter((o) => !o.isViewed).length

  const ProductTableSkeleton = () => (
    <div className="space-y-3">
      {[...Array(5)].map((_, i) => (
        <div key={i} className="flex items-center space-x-4 p-4">
          <Skeleton className="h-12 w-12 rounded" />
          <div className="space-y-2 flex-1">
            <Skeleton className="h-4 w-[200px]" />
            <Skeleton className="h-4 w-[100px]" />
          </div>
          <Skeleton className="h-4 w-[80px]" />
          <Skeleton className="h-4 w-[60px]" />
          <div className="flex space-x-2">
            <Skeleton className="h-8 w-8" />
            <Skeleton className="h-8 w-8" />
          </div>
        </div>
      ))}
    </div>
  )

  const OrderTableSkeleton = () => (
    <div className="space-y-3">
      {[...Array(5)].map((_, i) => (
        <div key={i} className="flex items-center space-x-4 p-4">
          <Skeleton className="h-4 w-[120px]" />
          <Skeleton className="h-4 w-[100px]" />
          <Skeleton className="h-4 w-[60px]" />
          <Skeleton className="h-4 w-[100px]" />
          <Skeleton className="h-6 w-[80px] rounded-full" />
          <div className="space-y-1">
            <Skeleton className="h-4 w-[80px]" />
            <Skeleton className="h-3 w-[60px]" />
          </div>
          <Skeleton className="h-8 w-8" />
        </div>
      ))}
    </div>
  )

  const StatsSkeleton = () => (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mb-6 lg:mb-8">
      {[...Array(4)].map((_, i) => (
        <Card key={i}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <Skeleton className="h-4 w-[100px]" />
            <Skeleton className="h-4 w-4" />
          </CardHeader>
          <CardContent>
            <Skeleton className="h-8 w-[60px] mb-2" />
            <Skeleton className="h-3 w-[80px]" />
          </CardContent>
        </Card>
      ))}
    </div>
  )

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b sticky top-0 z-40">
        <div className="px-4 lg:px-6 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-xl lg:text-2xl font-bold text-gray-900">Admin Panel</h1>
            <div className="flex items-center space-x-2 lg:space-x-4">
              <span className="text-xs lg:text-sm text-gray-600 hidden sm:block">Xush kelibsiz, Admin</span>
              <Button variant="outline" size="sm">
                Chiqish
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="p-4 lg:p-6">
        {isLoadingProducts && isLoadingOrders ? (
          <StatsSkeleton />
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mb-6 lg:mb-8">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-xs lg:text-sm font-medium">Jami Mahsulotlar</CardTitle>
                <Package className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-xl lg:text-2xl font-bold">{products.length}</div>
                <p className="text-xs text-muted-foreground">Doimiy saqlangan</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-xs lg:text-sm font-medium">Jami Buyurtmalar</CardTitle>
                <BarChart3 className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-xl lg:text-2xl font-bold">{orders.length}</div>
                <p className="text-xs text-muted-foreground">Doimiy saqlangan</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-xs lg:text-sm font-medium">Ko'rilmagan</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-xl lg:text-2xl font-bold">{unviewedOrdersCount}</div>
                <p className="text-xs text-muted-foreground">Yangi kelganlar</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-xs lg:text-sm font-medium">Bugungi</CardTitle>
                <Heart className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-xl lg:text-2xl font-bold">
                  {orders.filter((o) => o.date === new Date().toISOString().split("T")[0]).length}
                </div>
                <p className="text-xs text-muted-foreground">Bugun kelgan</p>
              </CardContent>
            </Card>
          </div>
        )}

        <Tabs defaultValue="orders" className="space-y-4">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="orders" className="text-sm">
              Buyurtmalar{" "}
              {unviewedOrdersCount > 0 && <Badge className="ml-2 bg-red-500 text-xs">{unviewedOrdersCount}</Badge>}
            </TabsTrigger>
            <TabsTrigger value="products" className="text-sm">
              Mahsulotlar
            </TabsTrigger>
          </TabsList>

          <TabsContent value="orders" className="space-y-4">
            <Card>
              <CardHeader>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <CardTitle className="text-lg lg:text-xl">Buyurtmalar ro'yxati</CardTitle>
                    <CardDescription className="text-sm">Mijozlar buyurtmalarini boshqaring</CardDescription>
                  </div>
                  <Button onClick={() => fetchOrders(true)} variant="outline" size="sm" disabled={isRefreshingOrders}>
                    {isRefreshingOrders ? (
                      <>
                        <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                        <span className="hidden sm:inline">Yangilanmoqda...</span>
                      </>
                    ) : (
                      <>
                        <RefreshCw className="h-4 w-4 mr-2" />
                        <span className="hidden sm:inline">Yangilash</span>
                      </>
                    )}
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="p-0">
                {isLoadingOrders || isRefreshingOrders ? (
                  <div className="p-4">
                    <OrderTableSkeleton />
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead className="min-w-[120px]">Mijoz</TableHead>
                          <TableHead className="min-w-[100px]">Mahsulot</TableHead>
                          <TableHead className="min-w-[60px]">Miqdor</TableHead>
                          <TableHead className="min-w-[100px]">Telefon</TableHead>
                          <TableHead className="min-w-[80px]">Holat</TableHead>
                          <TableHead className="min-w-[100px]">Sana/Vaqt</TableHead>
                          <TableHead className="min-w-[60px]">Amallar</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {orders
                          .sort((a, b) => b.id - a.id)
                          .map((order) => (
                            <TableRow
                              key={order.id}
                              className={!order.isViewed ? "bg-blue-50 border-l-4 border-l-blue-500" : ""}
                            >
                              <TableCell className="font-medium">
                                <div className="flex items-center space-x-2">
                                  <span className="truncate">
                                    {order.customerInfo.firstName} {order.customerInfo.lastName}
                                  </span>
                                  {!order.isViewed && (
                                    <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse shrink-0"></div>
                                  )}
                                </div>
                              </TableCell>
                              <TableCell className="truncate">{order.productName}</TableCell>
                              <TableCell>{order.quantity} dona</TableCell>
                              <TableCell>
                                <a
                                  href={`tel:${order.customerInfo.phone}`}
                                  className="text-blue-600 hover:underline text-sm"
                                >
                                  {order.customerInfo.phone}
                                </a>
                              </TableCell>
                              <TableCell>
                                <Badge className={`${getStatusColor(order.status)} text-xs`}>{order.status}</Badge>
                              </TableCell>
                              <TableCell>
                                <div className="text-sm">
                                  <div>{order.date}</div>
                                  {order.time && <div className="text-gray-500 text-xs">{order.time}</div>}
                                </div>
                              </TableCell>
                              <TableCell>
                                <Button size="sm" variant="outline" onClick={() => handleViewOrder(order)}>
                                  <Eye className="h-4 w-4" />
                                </Button>
                              </TableCell>
                            </TableRow>
                          ))}
                      </TableBody>
                    </Table>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="products" className="space-y-4">
            <Card>
              <CardHeader>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <CardTitle className="text-lg lg:text-xl">Mahsulotlar ro'yxati</CardTitle>
                    <CardDescription className="text-sm">Barcha mahsulotlarni boshqaring</CardDescription>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <Button
                      onClick={() => fetchProducts(true)}
                      variant="outline"
                      size="sm"
                      disabled={isRefreshingProducts}
                    >
                      {isRefreshingProducts ? (
                        <>
                          <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                          <span className="hidden sm:inline">Yangilanmoqda...</span>
                        </>
                      ) : (
                        <>
                          <RefreshCw className="h-4 w-4 mr-2" />
                          <span className="hidden sm:inline">Yangilash</span>
                        </>
                      )}
                    </Button>
                    <Dialog open={isAddProductOpen} onOpenChange={setIsAddProductOpen}>
                      <DialogTrigger asChild>
                        <Button className="bg-blue-600 hover:bg-blue-700" size="sm">
                          <Plus className="h-4 w-4 mr-2" />
                          Yangi mahsulot
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="sm:max-w-[600px] max-h-[90vh] mx-4">
                        <DialogHeader>
                          <DialogTitle>Yangi mahsulot qo'shish</DialogTitle>
                          <DialogDescription>Yangi mahsulot ma'lumotlarini to'ldiring</DialogDescription>
                        </DialogHeader>
                        <ScrollArea className="max-h-[70vh] pr-4">
                          <form onSubmit={handleAddProduct} className="space-y-4">
                            <div>
                              <Label htmlFor="name">Mahsulot nomi *</Label>
                              <Input
                                id="name"
                                value={newProduct.name}
                                onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                                required
                                className="mt-1"
                              />
                            </div>
                            <div>
                              <Label htmlFor="description">Tavsif *</Label>
                              <Textarea
                                id="description"
                                value={newProduct.description}
                                onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
                                required
                                className="mt-1"
                              />
                            </div>
                            <div>
                              <Label htmlFor="category">Kategoriya *</Label>
                              <select
                                value={newProduct.category}
                                onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
                                className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                required
                              >
                                <option value="">Kategoriyani tanlang</option>
                                <option value="Boltalar">Boltalar</option>
                                <option value="Qishloq xo'jaligi">Qishloq xo'jaligi</option>
                                <option value="Bog'dorchilik">Bog'dorchilik</option>
                              </select>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                              <div>
                                <Label htmlFor="price">Narx (so'm) *</Label>
                                <Input
                                  id="price"
                                  value={newProduct.price}
                                  onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
                                  required
                                  className="mt-1"
                                />
                              </div>
                              <div>
                                <Label htmlFor="stock">Omborda (dona) *</Label>
                                <Input
                                  id="stock"
                                  type="number"
                                  value={newProduct.stock}
                                  onChange={(e) =>
                                    setNewProduct({ ...newProduct, stock: Number.parseInt(e.target.value) })
                                  }
                                  required
                                  className="mt-1"
                                />
                              </div>
                            </div>

                            <div>
                              <Label>Mahsulot rasmlari *</Label>
                              <div className="mt-2">
                                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-4">
                                  <input
                                    type="file"
                                    multiple
                                    accept="image/*"
                                    onChange={(e) => handleImageUpload(e, false)}
                                    className="hidden"
                                    id="image-upload"
                                    disabled={isUploading}
                                  />
                                  <label
                                    htmlFor="image-upload"
                                    className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg cursor-pointer hover:bg-blue-700 disabled:opacity-50 text-sm"
                                  >
                                    {isUploading ? (
                                      <>
                                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                                        Yuklanmoqda...
                                      </>
                                    ) : (
                                      <>
                                        <Camera className="h-4 w-4" />
                                        Galereyadan tanlash
                                      </>
                                    )}
                                  </label>
                                  <span className="text-sm text-gray-500">Ko'p rasmlar tanlash mumkin</span>
                                </div>

                                {newProduct.images.length > 0 && (
                                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                                    {newProduct.images.map((image, index) => (
                                      <div key={index} className="relative group">
                                        <Image
                                          src={image || "/placeholder.svg"}
                                          alt={`Rasm ${index + 1}`}
                                          width={150}
                                          height={150}
                                          className="w-full h-24 sm:h-32 object-cover rounded-lg border"
                                          onError={(e) => {
                                            e.currentTarget.src = "/placeholder.svg?height=150&width=150"
                                          }}
                                        />
                                        <button
                                          type="button"
                                          onClick={() => removeImage(index, false)}
                                          className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                                        >
                                          <X className="h-3 w-3 sm:h-4 sm:w-4" />
                                        </button>
                                      </div>
                                    ))}
                                  </div>
                                )}
                              </div>
                            </div>

                            <div className="flex flex-col sm:flex-row gap-3 pt-4">
                              <Button
                                type="button"
                                variant="outline"
                                onClick={() => setIsAddProductOpen(false)}
                                className="flex-1"
                              >
                                Bekor qilish
                              </Button>
                              <Button
                                type="submit"
                                className="flex-1 bg-blue-600 hover:bg-blue-700"
                                disabled={isUploading}
                              >
                                Qo'shish
                              </Button>
                            </div>
                          </form>
                        </ScrollArea>
                      </DialogContent>
                    </Dialog>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-0">
                {isLoadingProducts || isRefreshingProducts ? (
                  <div className="p-4">
                    <ProductTableSkeleton />
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead className="min-w-[80px]">Rasm</TableHead>
                          <TableHead className="min-w-[150px]">Nomi</TableHead>
                          <TableHead className="min-w-[100px]">Kategoriya</TableHead>
                          <TableHead className="min-w-[100px]">Narx</TableHead>
                          <TableHead className="min-w-[80px]">Omborda</TableHead>
                          <TableHead className="min-w-[100px]">Amallar</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {products.map((product) => (
                          <TableRow key={product.id}>
                            <TableCell>
                              <div className="flex space-x-1">
                                {product.images.slice(0, 2).map((image, index) => (
                                  <Image
                                    key={index}
                                    src={image || "/placeholder.svg"}
                                    alt={product.name}
                                    width={32}
                                    height={32}
                                    className="w-8 h-8 object-cover rounded border"
                                    onError={(e) => {
                                      e.currentTarget.src = "/placeholder.svg?height=32&width=32"
                                    }}
                                  />
                                ))}
                                {product.images.length > 2 && (
                                  <div className="w-8 h-8 bg-gray-200 rounded border flex items-center justify-center text-xs">
                                    +{product.images.length - 2}
                                  </div>
                                )}
                              </div>
                            </TableCell>
                            <TableCell className="font-medium">
                              <div className="truncate max-w-[150px]">{product.name}</div>
                            </TableCell>
                            <TableCell>
                              <Badge variant="secondary" className="text-xs">
                                {product.category}
                              </Badge>
                            </TableCell>
                            <TableCell className="text-sm">{product.price}</TableCell>
                            <TableCell className="text-sm">{product.stock} dona</TableCell>
                            <TableCell>
                              <div className="flex space-x-1">
                                <Button size="sm" variant="outline" onClick={() => handleEditProduct(product)}>
                                  <Edit className="h-3 w-3 sm:h-4 sm:w-4" />
                                </Button>
                                <Button size="sm" variant="outline" onClick={() => handleDeleteProduct(product.id)}>
                                  <Trash2 className="h-3 w-3 sm:h-4 sm:w-4" />
                                </Button>
                              </div>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      <Dialog open={isEditProductOpen} onOpenChange={setIsEditProductOpen}>
        <DialogContent className="sm:max-w-[600px] max-h-[90vh] mx-4">
          <DialogHeader>
            <DialogTitle>Mahsulotni tahrirlash</DialogTitle>
            <DialogDescription>Mahsulot ma'lumotlarini yangilang</DialogDescription>
          </DialogHeader>
          <ScrollArea className="max-h-[70vh] pr-4">
            <form onSubmit={handleUpdateProduct} className="space-y-4">
              <div>
                <Label htmlFor="edit-name">Mahsulot nomi *</Label>
                <Input
                  id="edit-name"
                  value={editProduct.name}
                  onChange={(e) => setEditProduct({ ...editProduct, name: e.target.value })}
                  required
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="edit-description">Tavsif *</Label>
                <Textarea
                  id="edit-description"
                  value={editProduct.description}
                  onChange={(e) => setEditProduct({ ...editProduct, description: e.target.value })}
                  required
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="edit-category">Kategoriya *</Label>
                <select
                  value={editProduct.category}
                  onChange={(e) => setEditProduct({ ...editProduct, category: e.target.value })}
                  className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  required
                >
                  <option value="">Kategoriyani tanlang</option>
                  <option value="Boltalar">Boltalar</option>
                  <option value="Qishloq xo'jaligi">Qishloq xo'jaligi</option>
                  <option value="Bog'dorchilik">Bog'dorchilik</option>
                </select>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="edit-price">Narx (so'm) *</Label>
                  <Input
                    id="edit-price"
                    value={editProduct.price}
                    onChange={(e) => setEditProduct({ ...editProduct, price: e.target.value })}
                    required
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="edit-stock">Omborda (dona) *</Label>
                  <Input
                    id="edit-stock"
                    type="number"
                    value={editProduct.stock}
                    onChange={(e) => setEditProduct({ ...editProduct, stock: Number.parseInt(e.target.value) })}
                    required
                    className="mt-1"
                  />
                </div>
              </div>

              <div>
                <Label>Mahsulot rasmlari *</Label>
                <div className="mt-2">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-4">
                    <input
                      type="file"
                      multiple
                      accept="image/*"
                      onChange={(e) => handleImageUpload(e, true)}
                      className="hidden"
                      id="edit-image-upload"
                      disabled={isUploading}
                    />
                    <label
                      htmlFor="edit-image-upload"
                      className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg cursor-pointer hover:bg-blue-700 disabled:opacity-50 text-sm"
                    >
                      {isUploading ? (
                        <>
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                          Yuklanmoqda...
                        </>
                      ) : (
                        <>
                          <Camera className="h-4 w-4" />
                          Yangi rasmlar qo'shish
                        </>
                      )}
                    </label>
                    <span className="text-sm text-gray-500">Ko'p rasmlar tanlash mumkin</span>
                  </div>

                  {editProduct.images.length > 0 && (
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                      {editProduct.images.map((image, index) => (
                        <div key={index} className="relative group">
                          <Image
                            src={image || "/placeholder.svg"}
                            alt={`Rasm ${index + 1}`}
                            width={150}
                            height={150}
                            className="w-full h-24 sm:h-32 object-cover rounded-lg border"
                            onError={(e) => {
                              e.currentTarget.src = "/placeholder.svg?height=150&width=150"
                            }}
                          />
                          <button
                            type="button"
                            onClick={() => removeImage(index, true)}
                            className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                          >
                            <X className="h-3 w-3 sm:h-4 sm:w-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-4">
                <Button type="button" variant="outline" onClick={() => setIsEditProductOpen(false)} className="flex-1">
                  Bekor qilish
                </Button>
                <Button type="submit" className="flex-1 bg-blue-600 hover:bg-blue-700" disabled={isUploading}>
                  Yangilash
                </Button>
              </div>
            </form>
          </ScrollArea>
        </DialogContent>
      </Dialog>

      <Dialog open={isOrderDetailOpen} onOpenChange={setIsOrderDetailOpen}>
        <DialogContent className="sm:max-w-[600px] mx-4 max-h-[90vh]">
          <DialogHeader>
            <DialogTitle>Buyurtma tafsilotlari</DialogTitle>
            <DialogDescription>Buyurtma #{selectedOrder?.id}</DialogDescription>
          </DialogHeader>

          {selectedOrder && (
            <ScrollArea className="max-h-[70vh] pr-4">
              <div className="space-y-6">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h3 className="font-semibold mb-2">Mahsulot ma'lumotlari</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-gray-600">Mahsulot nomi</p>
                      <p className="font-medium">{selectedOrder.productName}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Miqdor</p>
                      <p className="font-medium">{selectedOrder.quantity} dona</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Narx</p>
                      <p className="font-medium text-blue-600">{selectedOrder.totalPrice}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Holat</p>
                      <Badge className={getStatusColor(selectedOrder.status)}>{selectedOrder.status}</Badge>
                    </div>
                  </div>
                </div>

                <div className="bg-blue-50 p-4 rounded-lg">
                  <h3 className="font-semibold mb-2">Mijoz ma'lumotlari</h3>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-2">
                      <Users className="h-4 w-4 text-blue-600" />
                      <span>
                        {selectedOrder.customerInfo.firstName} {selectedOrder.customerInfo.lastName}
                      </span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Phone className="h-4 w-4 text-blue-600" />
                      <a href={`tel:${selectedOrder.customerInfo.phone}`} className="text-blue-600 hover:underline">
                        {selectedOrder.customerInfo.phone}
                      </a>
                    </div>
                    <div className="flex items-start space-x-2">
                      <MapPin className="h-4 w-4 text-blue-600 mt-1" />
                      <span>{selectedOrder.customerInfo.address}</span>
                    </div>
                    {selectedOrder.customerInfo.notes && (
                      <div className="mt-3">
                        <p className="text-sm text-gray-600">Qo'shimcha ma'lumot:</p>
                        <p className="text-sm bg-white p-2 rounded border">{selectedOrder.customerInfo.notes}</p>
                      </div>
                    )}
                  </div>
                </div>

                <div className="bg-green-50 p-4 rounded-lg">
                  <h3 className="font-semibold mb-2">Buyurtma ma'lumotlari</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-gray-600">Sana</p>
                      <p className="font-medium">{selectedOrder.date}</p>
                    </div>
                    {selectedOrder.time && (
                      <div>
                        <p className="text-sm text-gray-600">Vaqt</p>
                        <p className="font-medium">{selectedOrder.time}</p>
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-4">
                  <Button variant="outline" onClick={() => setIsOrderDetailOpen(false)} className="flex-1">
                    Yopish
                  </Button>
                  <Button
                    onClick={() => window.open(`tel:${selectedOrder.customerInfo.phone}`)}
                    className="flex-1 bg-green-600 hover:bg-green-700"
                  >
                    <Phone className="h-4 w-4 mr-2" />
                    Qo'ng'iroq qilish
                  </Button>
                </div>
              </div>
            </ScrollArea>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
