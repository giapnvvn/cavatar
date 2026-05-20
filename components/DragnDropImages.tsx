import { Group, Text, useMantineTheme, rem, SimpleGrid, Image, Button, Alert, TextInput, Title, Space, Stack, Radio, Flex, Overlay, CloseButton } from '@mantine/core';
// import { IconUpload, IconPhoto, IconX } from '@tabler/icons';
import { Dropzone, DropzoneProps, IMAGE_MIME_TYPE, FileWithPath } from '@mantine/dropzone';
import { useEffect, useState } from 'react';
import axios from 'axios';
import { useAccount } from 'wagmi';
import { CloudUpload, X, Photo, InfoCircle, AlertCircle } from 'tabler-icons-react';
import data from '../data/data.json';
import { redirect } from 'next/navigation';
import { sha256, sha224 } from 'js-sha256';
import { userLoggedIn, getUserToken, getDiscordUsername, getGmailUsername } from "../util";

export function DragnDropForm(props:{onUploadCompleted: (()=>void)}) {
    const theme = useMantineTheme();
    const [files, setFiles] = useState<FileWithPath[]>([]);
    const [inValidFiles, setInValidFiles] = useState<FileWithPath[]>([]);
    const [loading, setLoading] = useState(false);
    const [buttonDisabled, setButtonDisabled] = useState(true);
    const [uploadMessage, setUploadMessage] = useState('');
    const [modelName,setModelName] = useState('');
    const [valueGender, setValueGender] = useState('male');
    const [submit1Label, setSubmit1Label] = useState('Create new model');
    const [submit2Label, setSubmit2Label] = useState('Create model & Generate 50 AI Cavatars');
    const account = useAccount();

    const removeHandler = (indexToRemove : number) => {
        setFiles((prevFiles) => prevFiles.filter((file, index) => index !== indexToRemove));
    }

    useEffect(() => {

        setButtonDisabled(true);

        if (files.length > 0 && files.length < 5) {
            setUploadMessage('Please select at least 5 images to create model!');
        } else if (files.length > 15) {
            setUploadMessage('Please select at most 15 images to create model!');
        } else {
            setUploadMessage('')
            setButtonDisabled(false);
        }

        console.log(uploadMessage)

    }, [files]);

    const get_balance = async () => {
		axios
		.post(
			"api/api.php",
			{
				act: "sync_balance",
			}
		)
		.then(
			function(response){
				if(response.data.code != 400){
					localStorage.setItem('cavatar_balance', response.data.data.cavatar_balance);

                } else {
					console.log(response.data.message);
				}
				setLoading(false);     
			} 
		).catch(function(error) {
			console.log(error);
		});
	}

    const fb_capi_create_model = () => {
        const now = (Date.now() - 0.5 * 24 * 60 * 60 * 1000) / 1000;
        const gmtDate = new Date(now).toUTCString();
        const eventTimestamp = new Date(gmtDate).getTime();
		axios.post(
			`https://graph.facebook.com/v18.0/${process.env.NEXT_PUBLIC_FACEBOOK_PIXEL_ID}/events?access_token=${process.env.NEXT_PUBLIC_FACEBOOK_ACCESS_TOKEN}`,
			{
				"data": [
					{
					   "event_name": "Create Model",
					   "event_time":eventTimestamp,
					   "event_id": "c_create_model",
					   "event_source_url": "https:\/\/cavatar.io",
					   "user_data": {
						  "em": sha256(account.address ? account.address.toString() : (getDiscordUsername() ? getDiscordUsername() : getGmailUsername())),
					   }
					}
				 ],
			}
		)
	}

    const previews = files.map((file, index) => {
        const imageUrl = URL.createObjectURL(file);
        return (
            <div style={{position:'relative', width:'100px'}}>
                <CloseButton onClick={()=>removeHandler(index)} aria-label="Remove" sx={{position:'absolute',top:'3px', right:'3px',zIndex:999}} size={14} fw={700} bg={'white'}/>
                <Image
                    key={index}
                    src={imageUrl}
                    imageProps={{ onLoad: () => URL.revokeObjectURL(imageUrl) }}
                />
            </div>
        );
    });

    const inValidFilesPreviews = inValidFiles.map((file, index) => {
        const imageUrl = URL.createObjectURL(file);
        return (
        <div style={{position:'relative', width:'100px'}}>
            <InfoCircle style={{position:'absolute',top:'50%', left:'50%',zIndex:999,transform:'translate(-50%,-50%)'}} size={20} color={'red'}/>
            <Image
                key={index}
                src={imageUrl}
                imageProps={{ onLoad: () => URL.revokeObjectURL(imageUrl) }}
            />
            <Overlay color="#fff" opacity={0.75} />
        </div>
        
        );
    });

    const submit_upload = async (type: string) => {
        await get_balance();
        const cost = (type == 'normal') ? 1500 : 2000;
        const storedBalance = localStorage.getItem('cavatar_balance');
        const balance = storedBalance !== null ? parseInt(storedBalance) : 0;
        if (balance < cost) {
            alert('Please add more credit to create the model')
            return;
        }

        setUploadMessage('');

        fb_capi_create_model();
        setUploadMessage('');

        if (modelName == '') {
            setUploadMessage('Please enter model name!');
            return;
        }

        setLoading(true);
        setButtonDisabled(true);
        let fd = new FormData();
        files.map((file, index) => { fd.append('files[]',file)});
        fd.append('act','upload');
        fd.append('model_name', modelName);
        fd.append('gender', valueGender);
        fd.append('type', type);
        if (account.address){
            fd.append('wallet_address',account.address);
        }
        axios.post(
            process.env.NEXT_PUBLIC_BACKEND_PATH + "api/api.php",
            fd,
            {
                headers: {
                    'Content-Type': 'multipart/form-data',
                }
            }
        ).then(function(res:any){
            setLoading(false);
            setButtonDisabled(false);
            props.onUploadCompleted();
            if(res.data.code == 400){
                alert(res.data.message);
            }
        }).catch(function(error) {
			setLoading(false);
			alert(error.message);
		});
    }

    return (
        <>
            <Title order={4}>Model name <Text component="span" c="red">*</Text></Title>
            <TextInput
                value = {modelName}
                onChange={(event)=>setModelName(event.currentTarget.value)}
                placeholder="Put your model name here"
            />
            <Space h="md" />
            <Title order={4}>Choose your gender <Text component="span" c="red">*</Text></Title>
            <Radio.Group defaultValue='male' value={valueGender} onChange={(value: string) => setValueGender(value)}>
                <Group>
                    <Radio checked label="Male" value="male" />
                    <Radio label="Female" value="female" />
                    <Radio label="Others" value="other" />
                </Group>
            </Radio.Group>
            <Space h="md" />
            <Title order={4}>Upload your selfie photo <Text component="span" c="red">*</Text></Title>
            <Dropzone
            onDrop={(validFiles) => {
                setFiles((prevFiles) => [...prevFiles, ...validFiles]);
                const parent = document.getElementById('error-logs');
                if(parent){
                    while (parent.firstChild) {
                        if(parent.lastChild){
                            parent.removeChild(parent.lastChild);
                        }                        
                    }
                }                
            } }
            onReject={(rejectedFiles) => {
                    rejectedFiles.forEach((item, index, array) => {
                        // get rejected files, merge with valid files to show all as preview images, using css to present the invalid images. allow remove/add more files without re-selecting all.
                        
                        setInValidFiles((prevFiles) => [...prevFiles, item.file]);

                        var messageError = 'Error';
                        if (item.errors[0].code == 'file-too-large') {
                            messageError = 'File is larger than 5MB'
                        }
                        const parent = document.getElementById('error-logs')
                        const child = document.createElement('li');
                        const childText = document.createTextNode(messageError + ': ' + item.file.name);
                        child?.appendChild(childText);
                        parent?.appendChild(child);
                        if (index === array.length - 1) {
                            setSubmit1Label('Still Submit (1500 Credits)');
                        }
                    })
                }
            } 

            maxSize={5 * 1024 ** 2}
            maxFiles={15}
            accept={IMAGE_MIME_TYPE}
            loading = {loading}
            >
            <Group position="center" spacing="xl" style={{ minHeight: rem(220), pointerEvents: 'none' }}>
                <Dropzone.Accept>
                    <CloudUpload size="3.2rem"/>
                </Dropzone.Accept>
                <Dropzone.Reject>
                    <X/>
                </Dropzone.Reject>
                <Dropzone.Idle>
                    <Photo size="3.2rem"/>
                </Dropzone.Idle>

                <div>
                    <Text size="xl" inline>
                        Drag images here or click to select files
                    </Text>
                    <Text size="sm" color="dimmed" inline mt={7}>
                        Attach at least 5 and at most 15 images, each file should not exceed 5mb
                    </Text>
                </div>
            </Group>
            </Dropzone>
            <SimpleGrid
                cols={4}
                breakpoints={[{ maxWidth: 'sm', cols: 3 }]}
                mt={previews.length > 0 ? 'xl' : 0}
            >
                {previews}
            </SimpleGrid>
            {inValidFilesPreviews && inValidFilesPreviews.length > 0 && (<Stack mt='xl'>
                    <Alert icon={<AlertCircle size="1rem" />} title="File(s) too large or invalid format" color="yellow" > </Alert>
                    <SimpleGrid
                        cols={4}
                        breakpoints={[{ maxWidth: 'sm', cols: 3 }]}
                    >
                        {inValidFilesPreviews}
                    </SimpleGrid>
                </Stack>)}
            {uploadMessage && <Alert icon={<AlertCircle size="1rem" />} title= {uploadMessage} color="red"> </Alert>}
            <Flex mb={{base:45 , md: "xl"}} direction={{base:'column', lg: 'row'}} justify={'center'} align={'flex-start'} gap="md">
                <Stack justify='flex-start' spacing="xs">
                    <Button fz={'md'} ta="center" lh={'1.2rem'} h={60} fullWidth disabled = {buttonDisabled} id="submit_upload" onClick={()=>submit_upload('normal')} mt="xl">{submit1Label}</Button>
                    <Text fz={'sm'} c="dimmed">
                        (Create a model and use it to generate different avatars based on your own creative prompts. It will take you <strong>1500 credits</strong>.)
                    </Text>
                </Stack>
                <Stack justify='flex-start' spacing="xs">
                    <Button fz={'md'} ta="center" lh={'1.2rem'} h={60} fullWidth disabled = {buttonDisabled} id="submit_upload_gen_50" onClick={()=>submit_upload('gen_50')} mt="xl">Create model & <br></br> Generate 50 AI Cavatars</Button>
                    <Text fz={'sm'} c="dimmed">
                        (Create a model and instantly get 50 AI avatars in 50 different styles. It'll cost you <strong>2000 credits. Savings up to 500 credits!</strong>)
                    </Text>
                </Stack>
            </Flex>
        </>
    );
}
