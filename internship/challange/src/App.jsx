import { useState, useEffect } from "react";
import { Routes, Route, Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { fetchUsers, addUser } from "./redux/usersSlice";
import Detail from "./pages/detail";

import {
  Box, VStack, HStack, Input, Heading, Button, Flex, Text, Separator, Container, Spacer, Icon, NativeSelect, Grid, SimpleGrid
} from "@chakra-ui/react";

import {
MdSearch, MdAdd, MdPerson
} from "react-icons/md";

function App() {
  const dispatch = useDispatch();
  const { list: users, loading, error } = useSelector((state) => state.users)

  const [search, setSearch] = useState("")
  const [sortField, setSortField] = useState("id")
  const [sortOrder, setSortOrder] = useState("desc")

  const emptyUser = {
    name: "",
    username: "",
    email: "",
    address: { street: "", suite: "", city: "", zipcode: "" },
    phone: "",
    website: "",
    company: { name: "", catchPhrase: "", bs: "" },
  }

  const [newUser, setNewUser] = useState(emptyUser)

  useEffect(() => {
    if (users.length === 0) {
      dispatch(fetchUsers())
    }
  }, [dispatch])

  const handleChange = (e) => {
    const { name, value } = e.target;
    setNewUser((prev) => ({ ...prev, [name]: value }))
  };

  const handleAddressChange = (e) => {
    const { name, value } = e.target;
    setNewUser((prev) => ({
      ...prev,
      address: { ...prev.address, [name]: value }
    }));
  };

  const handleCompanyChange = (e) => {
    const { name, value } = e.target;
    setNewUser((prev) => ({
      ...prev,
      company: { ...prev.company, [name]: value }
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const userWithId = { ...newUser, id: Date.now() }
    dispatch(addUser(userWithId))
    setNewUser(emptyUser)
  };

  const displayedUsers = users
    .filter((user) => {
      const lowerSearch = search.toLowerCase().trim();
      return (
        user.name?.toLowerCase().includes(lowerSearch) ||
        user.email?.toLowerCase().includes(lowerSearch)
      );
    })
    .sort((a, b) => {

      let fieldA = a[sortField] || "";
      let fieldB = b[sortField] || "";


      if (typeof fieldA === "string" && typeof fieldB === "string") {
        fieldA = fieldA.toLowerCase()
        fieldB = fieldB.toLowerCase()
        return sortOrder === "asc"
          ? fieldA.localeCompare(fieldB)
          : fieldB.localeCompare(fieldA)
      }


      return sortOrder === "asc" ? fieldA - fieldB : fieldB - fieldA;
    });

  return (
    <Container maxW="container.xl" py={10}>
      <VStack gap={8} align="stretch">

        
        <Flex align="center">
          <Heading size="3xl" fontWeight="black">Mini Challange</Heading>
          <Spacer />

        </Flex>

        <Routes>
          <Route path="/" element={
            <VStack gap={8} align="stretch">

              
              {loading && (
                <Heading size="md" color="blue.500">Loading Users...</Heading>
              )}
              {error && (
                <Text color="red.500">Error loading users: {error}</Text>
              )}

              
              <HStack gap={4} p={4} bg="blue.50" borderRadius="2xl">
                <Icon as={MdSearch} boxSize={6} color="blue.500" />
                <Input
                  placeholder="Filter by name or email..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  bg="white"
                  borderRadius="full"
                />
                <NativeSelect.Root maxW="180px">
                  <NativeSelect.Field value={sortField} onChange={(e) => setSortField(e.target.value)}>
                    <option value="name">Sort by Name</option>
                    <option value="email">Sort by Email</option>
                  </NativeSelect.Field>
                </NativeSelect.Root>
                <Button onClick={() => setSortOrder(sortOrder === "asc" ? "desc" : "asc")} variant="ghost" colorPalette="blue">
                  {sortOrder.toUpperCase()}
                </Button>
              </HStack>

              <Grid templateColumns={{ base: "1fr", xl: "1fr 1fr" }} gap={10} alignItems="start">

                
                <VStack as="form" onSubmit={handleSubmit} gap={5} p={8} border="1px solid" borderColor="gray.200" borderRadius="3xl" shadow="sm">
                  <Heading size="md" alignSelf="start" color="blue.600">Personal Information</Heading>
                  <SimpleGrid columns={2} gap={4} w="full">
                    <Input name="name" placeholder="Full Name" value={newUser.name} onChange={handleChange} required />
                    <Input name="username" placeholder="Username" value={newUser.username} onChange={handleChange} />
                    <Input name="email" placeholder="Email" type="email" value={newUser.email} onChange={handleChange} required />
                    <Input name="phone" placeholder="Phone Number" value={newUser.phone} onChange={handleChange} />
                    <Input name="website" placeholder="Website (URL)" value={newUser.website} onChange={handleChange} />
                  </SimpleGrid>

                  <Separator />
                  <Heading size="md" alignSelf="start" color="blue.600">Address Details</Heading>
                  <SimpleGrid columns={2} gap={4} w="full">
                    <Input name="street" placeholder="Street" value={newUser.address.street} onChange={handleAddressChange} />
                    <Input name="suite" placeholder="Suite/Apt" value={newUser.address.suite} onChange={handleAddressChange} />
                    <Input name="city" placeholder="City" value={newUser.address.city} onChange={handleAddressChange} />
                    <Input name="zipcode" placeholder="Zip Code" value={newUser.address.zipcode} onChange={handleAddressChange} />
                  </SimpleGrid>

                  <Separator />
                  <Heading size="md" alignSelf="start" color="blue.600">Company Details</Heading>
                  <VStack gap={3} w="full">
                    <Input name="name" placeholder="Company Name" value={newUser.company.name} onChange={handleCompanyChange} />
                    <Input name="catchPhrase" placeholder="Catch Phrase" value={newUser.company.catchPhrase} onChange={handleCompanyChange} />
                    <Input name="bs" placeholder="Business Slogan" value={newUser.company.bs} onChange={handleCompanyChange} />
                  </VStack>

                  <Button type="submit" colorPalette="blue" w="full" size="xl" borderRadius="xl">
                    <Icon><MdAdd /></Icon> Register User
                  </Button>
                </VStack>

                
                <VStack align="stretch" gap={4}>

                  {displayedUsers.length === 0 && !loading && (
                    <Box textAlign="center" py={10} bg="gray.50" borderRadius="2xl" border="1px dashed" borderColor="gray.300">
                      <Text color="gray.500" fontWeight="medium">
                        No users found matching "{search}"
                      </Text>
                      <Button variant="ghost" size="sm" mt={2} onClick={() => setSearch("")}>
                        Clear Search
                      </Button>
                    </Box>
                  )}

                  <Heading size="md">Registered Users ({displayedUsers.length})</Heading>
                  <Separator />
                  <Box overflowY="auto" maxH="800px" pr={2}>
                    <VStack gap={4} align="stretch">
                      {displayedUsers.map((user) => (
                        <Box
                          key={user.id}
                          p={5}
                          borderWidth="1px"
                          borderRadius="2xl"
                          _hover={{ shadow: "md", borderColor: "blue.300", transform: "translateY(-2px)" }}
                          transition="all 0.2s"
                        >
                          <Flex justify="space-between" align="center">
                            <HStack gap={4}>
                              <Box p={3} bg="blue.50" borderRadius="xl">
                                <Icon as={MdPerson} color="blue.600" boxSize={6} />
                              </Box>
                              <Box>
                                <Text fontWeight="bold" fontSize="lg">{user.name}</Text>
                                <Text fontSize="xs" color="gray.500">{user.email}</Text>
                              </Box>
                            </HStack>
                            <Link to={`/detail/${user.id}`}>
                              <Button variant="outline" size="sm" borderRadius="full">Profile</Button>
                            </Link>
                          </Flex>
                        </Box>
                      ))}
                    </VStack>
                  </Box>
                </VStack>

              </Grid>
            </VStack>
          } />

          
          <Route path="/detail/:id" element={<Detail />} />
        </Routes>

      </VStack>
    </Container>
  );
}

export default App;