import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { updateUser, deleteUser } from "../redux/usersSlice";
import {
  Box, VStack, HStack, Input, Heading, Button, Flex, Text, Separator, Container, Icon, SimpleGrid, IconButton
} from "@chakra-ui/react";
import { MdArrowBack, MdSave, MdDelete, MdPerson } from "react-icons/md";

function Detail() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  
  const { list: users } = useSelector((state) => state.users);
  const user = users.find((u) => u.id === Number(id));

  const [editedUser, setEditedUser] = useState(null);
  const isUnchanged = JSON.stringify(editedUser) === JSON.stringify(user);

  useEffect(() => {
    if (user) {
      setEditedUser(user);
    }
  }, [user]);

  
  if (!user || !editedUser) {
    return (
      <Container py={20} textAlign="center">
        <Heading>User not found</Heading>
        <Button mt={4} onClick={() => navigate("/")}>Go Back Home</Button>
      </Container>
    );
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setEditedUser((prev) => ({ ...prev, [name]: value }))
  };

  const handleAddressChange = (e) => {
    const { name, value } = e.target
    setEditedUser((prev) => ({
      ...prev,
      address: { ...prev.address, [name]: value }
    }));
  };

  const handleCompanyChange = (e) => {
    const { name, value } = e.target
    setEditedUser((prev) => ({
      ...prev,
      company: { ...prev.company, [name]: value }
    }));
  };

  const handleUpdate = (e) => {
    e.preventDefault();
    dispatch(updateUser(editedUser));
    alert("User updated successfully!")
  };

  const handleDelete = () => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      dispatch(deleteUser(user.id))
      navigate("/")
    }
  };

  return (
    <Container maxW="container.md" py={5}>
      <VStack gap={6} align="stretch">
        <HStack>
          <IconButton
            variant="ghost"
            onClick={() => navigate("/")}
            aria-label="Back"
          >
            <MdArrowBack />
          </IconButton>
          <Heading size="lg">Profile: {user.name}</Heading>
        </HStack>

        <Box
          as="form"
          onSubmit={handleUpdate}
          p={8}
          borderWidth="1px"
          borderRadius="3xl"
          shadow="sm"
          bg="white"
        >
          <VStack gap={5} align="stretch">
            <HStack gap={3}>
              <Icon as={MdPerson} boxSize={6} color="blue.500" />
              <Heading size="md" color="blue.600">Personal Info</Heading>
            </HStack>

            <SimpleGrid columns={2} gap={4}>
              <Box>
                <Text fontSize="sm" mb={1} fontWeight="bold">Full Name</Text>
                <Input name="name" value={editedUser.name} onChange={handleChange} required />
              </Box>
              <Box>
                <Text fontSize="sm" mb={1} fontWeight="bold">Username</Text>
                <Input name="username" value={editedUser.username} onChange={handleChange} required />
              </Box>
              <Box>
                <Text fontSize="sm" mb={1} fontWeight="bold">Email</Text>
                <Input name="email" type="email" value={editedUser.email} onChange={handleChange} required />
              </Box>
              <Box>
                <Text fontSize="sm" mb={1} fontWeight="bold">Phone</Text>
                <Input name="phone" value={editedUser.phone} onChange={handleChange} required />
              </Box>
            </SimpleGrid>

            <Separator my={2} />

            <Heading size="md" color="blue.600">Address</Heading>
            <SimpleGrid columns={2} gap={4}>
              <Input name="street" placeholder="Street" value={editedUser.address.street} onChange={handleAddressChange} />
              <Input name="city" placeholder="City" value={editedUser.address.city} onChange={handleAddressChange} />
            </SimpleGrid>

            <Separator my={2} />

            <Heading size="md" color="blue.600">Company</Heading>
            <Input name="name" placeholder="Company Name" value={editedUser.company.name} onChange={handleCompanyChange} />

            <Flex gap={4} pt={4}>
              <Button
                type="submit"
                colorPalette="blue"
                flex={1}
                size="lg"
                borderRadius="xl"
                
                disabled={isUnchanged}
                
                opacity={isUnchanged ? 0.5 : 1}
                cursor={isUnchanged ? "not-allowed" : "pointer"}
              >
                <Icon mr={2}><MdSave /></Icon> Save Changes
              </Button>
              <Button
                variant="outline"
                colorPalette="red"
                onClick={handleDelete}
                size="lg"
                borderRadius="xl"
              >
                <Icon mr={2}><MdDelete /></Icon> Delete
              </Button>
            </Flex>
          </VStack>
        </Box>
      </VStack>
    </Container>
  );
}

export default Detail;